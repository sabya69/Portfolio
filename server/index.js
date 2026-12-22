require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const nodemailer = require('nodemailer');
const rateLimit = require('express-rate-limit');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { validateEmailDomain, detectGibberish, validateContent } = require('./emailValidator');
const initialData = require('./data/initialData.json');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
if (process.env.VERCEL) app.set('trust proxy', 1);
// mounted before the JSON parser and API limiter: it has its own size and rate limits
app.use('/api/gallery', require('./gallery'));
app.use(express.json());

// Persistent Local File Log for Sent Emails (ensures 1 message per email even if MongoDB is offline)
const CONTACT_LOG_FILE = path.join(__dirname, 'data', 'contact_logs.json');
function getLocalContactLogs() {
  try {
    if (fs.existsSync(CONTACT_LOG_FILE)) {
      const data = fs.readFileSync(CONTACT_LOG_FILE, 'utf-8');
      return JSON.parse(data);
    }
  } catch (e) {
    console.error('Error reading contact_logs.json:', e);
  }
  return [];
}

function saveLocalContactLog(email, name) {
  try {
    const logs = getLocalContactLogs();
    logs.push({ email: email.toLowerCase().trim(), name, sentAt: new Date().toISOString() });
    fs.writeFileSync(CONTACT_LOG_FILE, JSON.stringify(logs, null, 2), 'utf-8');
  } catch (e) {
    console.error('Error saving to contact_logs.json:', e);
  }
}

async function hasEmailSent(email) {
  const normEmail = email.toLowerCase().trim();
  // 1. Check persistent file log
  const logs = getLocalContactLogs();
  if (logs.some(l => l.email === normEmail)) return true;
  // 2. Check MongoDB if connected
  if (isMongoConnected) {
    const existing = await ContactLogModel.findOne({ email: normEmail });
    if (existing) return true;
  }
  return false;
}

async function recordEmailSent(email, name) {
  const normEmail = email.toLowerCase().trim();
  saveLocalContactLog(normEmail, name);
  if (isMongoConnected) {
    try {
      await ContactLogModel.create({ email: normEmail, name });
    } catch (e) {
      console.warn('MongoDB log insert warning:', e.message);
    }
  }
}

// General API Rate Limiter (Max 100 requests per 15 minutes per IP)
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: 'error',
    message: 'Too many requests from this IP. Please try again after 15 minutes.'
  }
});

// Strict Contact Form Rate Limiter (Max 2 emails per hour per IP to prevent spam attacks)
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 2,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: 'error',
    message: 'Too many contact messages sent from your IP address. Please wait 1 hour before sending another message.'
  }
});

// Apply general rate limiting to all /api routes
app.use('/api', apiLimiter);

// Serve the built React client when a production build exists.
const clientDistPath = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) {
      return next();
    }
    return res.sendFile(path.join(clientDistPath, 'index.html'));
  });
} else {
  app.get('/', (req, res) => {
    res.json({
      status: 'success',
      message: 'Portfolio front-end is not built yet. Run "npm run dev" from the project root or "npm run build" inside client/ to serve the app.'
    });
  });
}

// Load store cleanly
function getLocalStore() {
  return initialData;
}


// MongoDB Setup (Optional / Fallback)
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/sabyasachi_portfolio';
let isMongoConnected = false;

// Define Mongoose Schema for Project
const ProjectSchema = new mongoose.Schema({
  id: String,
  title: String,
  category: String,
  techStack: [String],
  github: String,
  live: String,
  featured: Boolean,
  images: Array,
  highlights: [String],
  createdAt: { type: Date, default: Date.now }
});

const ProjectModel = mongoose.model('Project', ProjectSchema);

// Schema to track emails that have already sent a contact message (one message per email)
const ContactLogSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  name: String,
  sentAt: { type: Date, default: Date.now }
});

const ContactLogModel = mongoose.model('ContactLog', ContactLogSchema);

// In-memory OTP store: { email: { otp, expiresAt, attempts } }
const otpStore = new Map();



// Attempt connection silently
if (process.env.MONGO_URI) {
  mongoose.connect(MONGO_URI)
    .then(async () => {
      isMongoConnected = true;
      console.log('⚡ Connected to MongoDB instance!');
      const seedData = getLocalStore();
      const count = await ProjectModel.countDocuments();
      if (count === 0) {
        await ProjectModel.insertMany(seedData.projects);
        console.log('🌱 Seeded initial projects into MongoDB!');
      } else {
        for (const proj of seedData.projects) {
          if (proj.id) {
            const exists = await ProjectModel.exists({ id: proj.id });
            if (!exists) {
              await ProjectModel.create(proj);
            } else if (proj.images) {
              await ProjectModel.updateOne({ id: proj.id }, { $set: { images: proj.images, live: proj.live } });
            }
          }
        }
      }
    })
    .catch(() => {
      isMongoConnected = false;
    });
}

// API Routes

// GET Profile
app.get('/api/profile', (req, res) => {
  const store = getLocalStore();
  res.json({
    status: 'success',
    database: isMongoConnected ? 'MongoDB' : 'JSON',
    data: store.profile
  });
});

// GET Skills
app.get('/api/skills', (req, res) => {
  const store = getLocalStore();
  res.json({
    status: 'success',
    data: store.skillCategories
  });
});

// GET Education
app.get('/api/education', (req, res) => {
  const store = getLocalStore();
  res.json({
    status: 'success',
    data: store.education
  });
});

// GET Experience
app.get('/api/experience', (req, res) => {
  const store = getLocalStore();
  res.json({
    status: 'success',
    data: store.experience
  });
});

// GET Projects
app.get('/api/projects', async (req, res) => {
  const { category } = req.query;
  try {
    let projectsList = [];
    if (isMongoConnected) {
      projectsList = await ProjectModel.find().sort({ createdAt: -1 });
    } else {
      const store = getLocalStore();
      projectsList = store.projects;
    }

    if (category && category !== 'All') {
      projectsList = projectsList.filter(p => p.category.toLowerCase().includes(category.toLowerCase()));
    }

    res.json({
      status: 'success',
      count: projectsList.length,
      database: isMongoConnected ? 'MongoDB' : 'JSON',
      data: projectsList
    });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

// POST Add New Project
app.post('/api/projects', async (req, res) => {
  try {
    const { title, category, techStack, github, live, highlights, featured, images } = req.body;
    
    if (!title || !category) {
      return res.status(400).json({ status: 'error', message: 'Title and category are required.' });
    }

    const newProject = {
      id: `proj-${Date.now()}`,
      title,
      category,
      techStack: Array.isArray(techStack) ? techStack : (techStack ? techStack.split(',').map(s => s.trim()) : []),
      github: github || '',
      live: live || '',
      featured: Boolean(featured),
      images: Array.isArray(images) ? images : [],
      highlights: Array.isArray(highlights) ? highlights : (highlights ? [highlights] : []),
      createdAt: new Date()
    };

    if (isMongoConnected) {
      const created = await ProjectModel.create(newProject);
      res.status(201).json({ status: 'success', message: 'Project added to MongoDB successfully!', data: created });
    } else {
      const store = getLocalStore();
      store.projects.unshift(newProject);
      res.status(201).json({ status: 'success', message: 'Project added successfully!', data: newProject });
    }
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

// Helper: create SMTP transporter
function createTransporter() {
  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;
  if (!emailUser || !emailPass) return null;
  return nodemailer.createTransport({
    service: process.env.SMTP_SERVICE || 'gmail',
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT) || 465,
    secure: process.env.SMTP_SECURE !== 'false',
    auth: { user: emailUser, pass: emailPass }
  });
}

// OTP Rate Limiter (Max 3 OTP requests per 15 minutes per IP)
const otpLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 3,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: 'error',
    message: 'Too many OTP requests. Please try again after 15 minutes.'
  }
});

// POST Send OTP to verify email before allowing contact message
app.post('/api/contact/send-otp', otpLimiter, async (req, res) => {
  try {
    const { email, _hp_field, _ts } = req.body;

    // Honeypot check — this field should be empty (bots auto-fill hidden fields)
    if (_hp_field) {
      // Silently reject — don't give the spammer useful feedback
      return res.status(200).json({ status: 'success', message: 'Verification code sent. Please check your inbox.' });
    }

    // Timing check — reject if form was submitted too fast (< 3 seconds)
    if (_ts) {
      const elapsed = Date.now() - Number(_ts);
      if (elapsed < 3000) {
        return res.status(429).json({
          status: 'error',
          message: 'Please take a moment before submitting. Try again in a few seconds.'
        });
      }
    }

    if (!email) {
      return res.status(400).json({ status: 'error', message: 'Email is required.' });
    }

    const normalizedEmail = email.toLowerCase().trim();

    // Block disposable/temporary email domains
    const emailCheck = validateEmailDomain(normalizedEmail);
    if (!emailCheck.valid) {
      return res.status(403).json({
        status: 'error',
        message: emailCheck.reason
      });
    }

    // Detect gibberish/fake email usernames (e.g., hdifidsfhu@gmail.com)
    const gibberishCheck = detectGibberish(normalizedEmail);
    if (!gibberishCheck.valid) {
      return res.status(403).json({
        status: 'error',
        message: gibberishCheck.reason
      });
    }

    // Check if this email has already sent a message (persistent file + MongoDB)
    const alreadySent = await hasEmailSent(normalizedEmail);
    if (alreadySent) {
      return res.status(409).json({
        status: 'error',
        message: 'A message has already been sent from this email address. Only one message per email is allowed.'
      });
    }

    // Check if OTP was recently sent (prevent spamming the same email)
    const existingOtp = otpStore.get(normalizedEmail);
    if (existingOtp && existingOtp.expiresAt > Date.now() && (Date.now() - (existingOtp.createdAt || 0)) < 60000) {
      return res.status(429).json({
        status: 'error',
        message: 'OTP was already sent. Please wait at least 1 minute before requesting a new one.'
      });
    }

    // Generate 6-digit OTP
    const otp = crypto.randomInt(100000, 999999).toString();
    otpStore.set(normalizedEmail, {
      otp,
      expiresAt: Date.now() + 10 * 60 * 1000, // 10 minute expiry
      createdAt: Date.now(),
      attempts: 0
    });

    // Send OTP email
    const transporter = createTransporter();
    if (!transporter) {
      return res.status(500).json({
        status: 'error',
        message: 'Email service is not configured on the server.'
      });
    }

    await transporter.sendMail({
      from: `"Sabyasachi Portfolio" <${process.env.EMAIL_USER}>`,
      to: normalizedEmail,
      subject: 'Your Verification Code - Sabyasachi Portfolio',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 24px; color: #1e293b; max-width: 480px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff;">
          <h2 style="color: #2563eb; margin-top: 0; font-size: 20px; text-align: center;">🔐 Email Verification</h2>
          <p style="color: #64748b; font-size: 14px; text-align: center;">Use the code below to verify your email on Sabyasachi's Portfolio.</p>
          <div style="background: linear-gradient(135deg, #2563eb, #7c3aed); color: #ffffff; font-size: 32px; font-weight: 800; letter-spacing: 8px; text-align: center; padding: 20px; border-radius: 10px; margin: 20px 0;">
            ${otp}
          </div>
          <p style="font-size: 13px; color: #94a3b8; text-align: center;">This code expires in <strong>10 minutes</strong>. Do not share it with anyone.</p>
        </div>
      `
    });

    res.status(200).json({
      status: 'success',
      message: `Verification code sent to ${normalizedEmail}. Please check your inbox (and spam folder).`
    });
  } catch (err) {
    console.error('❌ OTP Send Error:', err);
    res.status(500).json({
      status: 'error',
      message: 'Failed to send verification code. Please try again.'
    });
  }
});

// POST Send Email via Nodemailer (SMTP) - Now requires OTP verification + one msg per email + content checks
app.post('/api/contact', contactLimiter, async (req, res) => {
  try {
    const { name, email, subject, message, otp } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide your name, email address, and message.'
      });
    }

    if (!otp) {
      return res.status(400).json({
        status: 'error',
        message: 'Please verify your email first by entering the OTP sent to your inbox.'
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    // 1. Block disposable/temporary email domains
    const emailCheck = validateEmailDomain(normalizedEmail);
    if (!emailCheck.valid) {
      return res.status(403).json({
        status: 'error',
        message: emailCheck.reason
      });
    }

    // 2. Detect gibberish/fake email usernames
    const gibberishCheck = detectGibberish(normalizedEmail);
    if (!gibberishCheck.valid) {
      return res.status(403).json({
        status: 'error',
        message: gibberishCheck.reason
      });
    }

    // 3. Validate message content, subject, and name (prevent spam & keyboard mashing)
    const contentCheck = validateContent({ name, subject, message });
    if (!contentCheck.valid) {
      return res.status(400).json({
        status: 'error',
        message: contentCheck.reason
      });
    }

    // 4. Verify OTP
    const storedOtp = otpStore.get(normalizedEmail);
    if (!storedOtp) {
      return res.status(400).json({
        status: 'error',
        message: 'No verification code found. Please request a new one.'
      });
    }

    if (storedOtp.expiresAt < Date.now()) {
      otpStore.delete(normalizedEmail);
      return res.status(400).json({
        status: 'error',
        message: 'Verification code has expired. Please request a new one.'
      });
    }

    // Limit OTP attempts to prevent brute-force
    if (storedOtp.attempts >= 5) {
      otpStore.delete(normalizedEmail);
      return res.status(429).json({
        status: 'error',
        message: 'Too many incorrect attempts. Please request a new verification code.'
      });
    }

    if (storedOtp.otp !== otp.toString().trim()) {
      storedOtp.attempts += 1;
      return res.status(400).json({
        status: 'error',
        message: `Incorrect verification code. ${5 - storedOtp.attempts} attempts remaining.`
      });
    }

    // OTP is valid — clean it up
    otpStore.delete(normalizedEmail);

    // 5. Check if this email has already sent a message
    const alreadySent = await hasEmailSent(normalizedEmail);
    if (alreadySent) {
      return res.status(409).json({
        status: 'error',
        message: 'A message has already been sent from this email address. Only one message per email is allowed.'
      });
    }

    const emailUser = process.env.EMAIL_USER;
    const notificationEmail = process.env.NOTIFICATION_EMAIL || emailUser || 'sabyasachidasbiswas@gmail.com';

    const transporter = createTransporter();
    if (!transporter) {
      console.warn('⚠️ SMTP credentials not set (EMAIL_USER / EMAIL_PASS missing in .env)');
      return res.status(500).json({
        status: 'error',
        message: 'Email service is not configured yet on the server. Please set EMAIL_USER and EMAIL_PASS environment variables.'
      });
    }

    const mailOptions = {
      from: `"${name} (Portfolio Inquiry)" <${emailUser}>`,
      replyTo: email,
      to: notificationEmail,
      subject: `[Portfolio Contact] ${subject || 'New Message'} from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 24px; color: #1e293b; max-width: 600px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff;">
          <h2 style="color: #2563eb; margin-top: 0; font-size: 20px;">📩 New Contact Inquiry</h2>
          <p style="color: #64748b; font-size: 14px;">Someone submitted a contact request from your Portfolio website.</p>
          <p style="color: #047857; font-size: 13px; background: #ecfdf5; padding: 6px 12px; border-radius: 6px; display: inline-block;">✅ Email verified via OTP</p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Sender Email:</strong> <a href="mailto:${email}" style="color: #2563eb;">${email}</a></p>
          <p><strong>Subject:</strong> ${subject || 'N/A'}</p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
          <p><strong>Message Content:</strong></p>
          <div style="background: #f8fafc; padding: 16px; border-radius: 8px; border: 1px solid #cbd5e1; white-space: pre-wrap; font-size: 15px; color: #0f172a;">${message}</div>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0 10px 0;" />
          <p style="font-size: 12px; color: #94a3b8; text-align: center;">Sent directly via Portfolio Express Nodemailer Service.</p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);

    // 6. Log this email in persistent storage and MongoDB so it can never send again
    await recordEmailSent(normalizedEmail, name);

    res.status(200).json({
      status: 'success',
      message: 'Message sent successfully! I will reply to your email as soon as possible.'
    });
  } catch (err) {
    console.error('❌ Nodemailer Email Error:', err);
    res.status(500).json({
      status: 'error',
      message: err.message || 'Failed to send email. Please check server SMTP configuration.'
    });
  }
});

// ---------------------------------------------------------------------------
// Call booking (chatbot)
// ---------------------------------------------------------------------------
const CALL_SLOTS = ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00']; // IST
const BOOKING_DAYS_AHEAD = 14;
const OWNER_WHATSAPP = (process.env.OWNER_WHATSAPP || '+916009671358').replace(/[^\d+]/g, '');

const BookingSchema = new mongoose.Schema({
  name: String,
  phone: String,
  topic: String,
  note: String,
  date: String, // YYYY-MM-DD (IST)
  time: String, // HH:mm (IST)
  createdAt: { type: Date, default: Date.now }
});
const BookingModel = mongoose.models.Booking || mongoose.model('Booking', BookingSchema);
const memoryBookings = [];

const bookLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { status: 'error', message: 'Too many booking requests from this IP. Please try again later or message me on WhatsApp.' }
});

function istNow() {
  return new Date(Date.now() + 5.5 * 60 * 60 * 1000); // read with getUTC* to get IST wall-clock
}
function istDateString(d) {
  return d.toISOString().slice(0, 10);
}

async function getBookedTimes(date) {
  const times = new Set(memoryBookings.filter((b) => b.date === date).map((b) => b.time));
  if (isMongoConnected) {
    try {
      const rows = await BookingModel.find({ date }).select('time -_id').lean();
      rows.forEach((r) => times.add(r.time));
    } catch (e) {
      console.warn('Booking lookup warning:', e.message);
    }
  }
  return [...times];
}

function validateBookingDate(date, time) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '')) return 'Invalid date.';
  if (!CALL_SLOTS.includes(time)) return 'Invalid time slot.';
  const now = istNow();
  const today = istDateString(now);
  const max = istDateString(new Date(now.getTime() + BOOKING_DAYS_AHEAD * 86400000));
  if (date < today || date > max) return `Please pick a date within the next ${BOOKING_DAYS_AHEAD} days.`;
  if (date === today) {
    const [h, m] = time.split(':').map(Number);
    const nowMinutes = now.getUTCHours() * 60 + now.getUTCMinutes();
    if (h * 60 + m < nowMinutes + 30) return 'That time has already passed. Please pick a later slot.';
  }
  return null;
}

async function sendWhatsAppNotification(text) {
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_WHATSAPP_FROM; // e.g. +14155238886 (Twilio sandbox)
  if (!sid || !token || !from) return false;
  try {
    const body = new URLSearchParams({ From: `whatsapp:${from}`, To: `whatsapp:${OWNER_WHATSAPP}`, Body: text });
    const r = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`, {
      method: 'POST',
      headers: {
        Authorization: 'Basic ' + Buffer.from(`${sid}:${token}`).toString('base64'),
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body
    });
    if (!r.ok) console.warn('Twilio WhatsApp error:', r.status, await r.text());
    return r.ok;
  } catch (e) {
    console.warn('Twilio WhatsApp exception:', e.message);
    return false;
  }
}

app.get('/api/book-call/slots', async (req, res) => {
  const date = String(req.query.date || '');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return res.status(400).json({ status: 'error', message: 'Invalid date.' });
  res.json({ status: 'success', slots: CALL_SLOTS, booked: await getBookedTimes(date) });
});

app.post('/api/book-call', bookLimiter, async (req, res) => {
  try {
    const clean = (v, max) => String(v || '').replace(/[\u0000-\u001f<>]/g, ' ').trim().slice(0, max);
    const name = clean(req.body.name, 60);
    const phone = clean(req.body.phone, 20);
    const topic = clean(req.body.topic, 80) || 'Just a chat';
    const note = clean(req.body.note, 300);
    const date = clean(req.body.date, 10);
    const time = clean(req.body.time, 5);

    if (name.length < 2) return res.status(400).json({ status: 'error', message: 'Please enter your name.' });
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 8 || digits.length > 15) {
      return res.status(400).json({ status: 'error', message: 'Please enter a valid WhatsApp number.' });
    }
    const dateError = validateBookingDate(date, time);
    if (dateError) return res.status(400).json({ status: 'error', message: dateError });

    const booked = await getBookedTimes(date);
    if (booked.includes(time)) {
      return res.status(409).json({ status: 'error', message: 'Sorry, that slot was just taken. Please pick another time.' });
    }

    const booking = { name, phone, topic, note, date, time };
    memoryBookings.push(booking);
    if (isMongoConnected) {
      try { await BookingModel.create(booking); } catch (e) { console.warn('Booking save warning:', e.message); }
    }

    const summary =
      `📞 New call request\n` +
      `Name: ${name}\nWhatsApp: ${phone}\nTopic: ${topic}\n` +
      `When: ${date} at ${time} IST` + (note ? `\nNote: ${note}` : '');

    const notified = { whatsapp: false, email: false };
    notified.whatsapp = await sendWhatsAppNotification(summary);

    const transporter = createTransporter();
    if (transporter) {
      try {
        await transporter.sendMail({
          from: `"Sabyasachi Portfolio" <${process.env.EMAIL_USER}>`,
          to: process.env.NOTIFICATION_EMAIL || process.env.EMAIL_USER,
          subject: `Call request from ${name} — ${date} ${time} IST`,
          text: summary
        });
        notified.email = true;
      } catch (e) {
        console.warn('Booking email warning:', e.message);
      }
    }

    res.json({ status: 'success', message: 'Call request received.', notified, booking: { date, time } });
  } catch (err) {
    console.error('Booking error:', err);
    res.status(500).json({ status: 'error', message: 'Could not save your booking. Please message me on WhatsApp instead.' });
  }
});

if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`🚀 Portfolio Express Backend running on http://localhost:${PORT}`);
  });
}

module.exports = app;
