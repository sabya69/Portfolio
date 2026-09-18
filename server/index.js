require('dotenv').config();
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


if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`🚀 Portfolio Express Backend running on http://localhost:${PORT}`);
  });
}

module.exports = app;
