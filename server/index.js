const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const initialDataPath = path.join(__dirname, 'data', 'initialData.json');

// Dynamic getter for JSON data
function getLocalStore() {
  try {
    return JSON.parse(fs.readFileSync(initialDataPath, 'utf8'));
  } catch (err) {
    console.error('Error reading initialData.json:', err);
    return { profile: {}, education: [], skillCategories: [], experience: [], projects: [] };
  }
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
    console.log('ℹ️ Running in persistent JSON mode. Hot-reloading initialData.json enabled!');
  });

// API Routes

// GET Profile
app.get('/api/profile', (req, res) => {
  const store = getLocalStore();
  res.json({
    status: 'success',
    database: isMongoConnected ? 'MongoDB' : 'In-Memory / JSON',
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

// GET Projects (Supporting category query filtering)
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
      database: isMongoConnected ? 'MongoDB' : 'In-Memory / JSON',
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
      fs.writeFileSync(initialDataPath, JSON.stringify(store, null, 2));
      res.status(201).json({ status: 'success', message: 'Project added successfully!', data: newProject });
    }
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

    res.status(200).json({
      status: 'success',
      message: `Thank you ${name}! Your message has been sent directly to Sabyasachi. He will get back to you shortly.`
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
