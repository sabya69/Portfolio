require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const nodemailer = require('nodemailer');
const rateLimit = require('express-rate-limit');
const initialData = require('./data/initialData.json');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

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

// Strict Contact Form Rate Limiter (Max 3 emails per 15 minutes per IP to prevent spam attacks)
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 3,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: 'error',
    message: 'Too many contact messages sent from your IP address. Please wait 15 minutes before sending another message.'
  }
});

// Apply general rate limiting to all /api routes
app.use('/api', apiLimiter);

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
          if (proj.id && proj.images) {
            await ProjectModel.updateOne({ id: proj.id }, { $set: { images: proj.images, live: proj.live } });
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

// POST Send Email via Nodemailer (SMTP) - Protected by contactLimiter (Max 3/15min)
app.post('/api/contact', contactLimiter, async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide your name, email address, and message.'
      });
    }

    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;
    const notificationEmail = process.env.NOTIFICATION_EMAIL || emailUser || 'sabyasachidasbiswas@gmail.com';

    if (!emailUser || !emailPass) {
      console.warn('⚠️ SMTP credentials not set (EMAIL_USER / EMAIL_PASS missing in .env)');
      return res.status(500).json({
        status: 'error',
        message: 'Email service is not configured yet on the server. Please set EMAIL_USER and EMAIL_PASS environment variables.'
      });
    }

    // Configure SMTP transporter
    const transporter = nodemailer.createTransport({
      service: process.env.SMTP_SERVICE || 'gmail',
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT) || 465,
      secure: process.env.SMTP_SECURE !== 'false',
      auth: {
        user: emailUser,
        pass: emailPass
      }
    });

    const mailOptions = {
      from: `"${name} (Portfolio Inquiry)" <${emailUser}>`,
      replyTo: email,
      to: notificationEmail,
      subject: `[Portfolio Contact] ${subject || 'New Message'} from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 24px; color: #1e293b; max-width: 600px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff;">
          <h2 style="color: #2563eb; margin-top: 0; font-size: 20px;">📩 New Contact Inquiry</h2>
          <p style="color: #64748b; font-size: 14px;">Someone submitted a contact request from your Portfolio website.</p>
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

if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`🚀 Portfolio Express Backend running on http://localhost:${PORT}`);
  });
}

module.exports = app;
