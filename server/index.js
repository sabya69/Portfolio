const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const initialData = require('./data/initialData.json');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Load store cleanly
function getLocalStore() {
  return initialData;
}

let contactMessages = [];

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

const ContactSchema = new mongoose.Schema({
  name: String,
  email: String,
  subject: String,
  message: String,
  createdAt: { type: Date, default: Date.now }
});

const ProjectModel = mongoose.model('Project', ProjectSchema);
const ContactModel = mongoose.model('Contact', ContactSchema);

// Attempt connection silently
if (process.env.MONGO_URI) {
  mongoose.connect(MONGO_URI)
    .then(async () => {
      isMongoConnected = true;
      console.log('⚡ Connected to MongoDB instance!');
      const count = await ProjectModel.countDocuments();
      if (count === 0) {
        const seedData = getLocalStore();
        await ProjectModel.insertMany(seedData.projects);
        console.log('🌱 Seeded initial projects into MongoDB!');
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

// Nodemailer Helper for Contact Form Email Notification
let nodemailer;
try {
  nodemailer = require('nodemailer');
} catch (e) {
  nodemailer = null;
}

async function sendContactEmail({ name, email, subject, message }) {
  if (!nodemailer) return false;
  const user = process.env.EMAIL_USER || process.env.SMTP_USER;
  const pass = process.env.EMAIL_PASS || process.env.SMTP_PASS;

  if (!user || !pass) {
    console.log('ℹ️ Email credentials (EMAIL_USER & EMAIL_PASS) not set. Skipping email dispatch.');
    return false;
  }

  const transporter = nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE || 'gmail',
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: false,
    auth: { user, pass }
  });

  const mailOptions = {
    from: `"Portfolio Contact" <${user}>`,
    to: process.env.NOTIFICATION_EMAIL || 'sabyasachidasbiswas@gmail.com',
    replyTo: email,
    subject: `[Portfolio Contact] ${subject || 'New Inquiry'} from ${name}`,
    html: `
      <div style="font-family: Arial, sans-serif; padding: 24px; color: #182135; max-width: 600px; border: 1px solid #e2eaf4; border-radius: 12px; background: #ffffff;">
        <h2 style="color: #5271ff; margin-top: 0; font-size: 1.4rem;">📬 New Contact Form Submission</h2>
        <div style="margin-bottom: 16px; font-size: 0.95rem;">
          <p style="margin: 6px 0;"><strong>Sender Name:</strong> ${name}</p>
          <p style="margin: 6px 0;"><strong>Sender Email:</strong> <a href="mailto:${email}" style="color: #5271ff;">${email}</a></p>
          <p style="margin: 6px 0;"><strong>Subject:</strong> ${subject || 'General Inquiry'}</p>
        </div>
        <hr style="border: none; border-top: 1px solid #e2eaf4; margin: 20px 0;" />
        <h3 style="color: #182135; font-size: 1.1rem; margin-bottom: 8px;">Message Content:</h3>
        <div style="background: #f8fbff; padding: 16px; border-radius: 8px; border: 1px solid #e2eaf4; white-space: pre-wrap; font-size: 0.96rem; line-height: 1.6;">${message}</div>
        <hr style="border: none; border-top: 1px solid #e2eaf4; margin: 20px 0;" />
        <p style="font-size: 0.8rem; color: #8898aa; margin: 0;">Sent directly from your Portfolio Website Contact Form (Sabyasachi Das Biswas)</p>
      </div>
    `
  };

  await transporter.sendMail(mailOptions);
  return true;
}

// GET Contact Messages (Admin/Debugging)
app.get('/api/contact', async (req, res) => {
  try {
    if (isMongoConnected) {
      const messages = await ContactModel.find().sort({ createdAt: -1 });
      return res.json({ status: 'success', count: messages.length, data: messages });
    }
    res.json({ status: 'success', count: contactMessages.length, data: contactMessages });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

// POST Contact Form Message
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ status: 'error', message: 'Name, email, and message are required.' });
    }

    const contactPayload = { name, email, subject: subject || 'General Inquiry', message, createdAt: new Date() };

    if (isMongoConnected) {
      await ContactModel.create(contactPayload);
    } else {
      contactMessages.push(contactPayload);
    }

    try {
      await sendContactEmail(contactPayload);
    } catch (emailErr) {
      console.error('Nodemailer error:', emailErr.message);
    }

    res.status(200).json({
      status: 'success',
      message: `Thank you ${name}! Your message has been sent successfully to Sabyasachi. He will get back to you shortly.`
    });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`🚀 Portfolio Express Backend running on http://localhost:${PORT}`);
  });
}

module.exports = app;
