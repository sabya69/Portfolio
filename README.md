# Sabyasachi Das Biswas — Interactive MERN Portfolio 🚀

A full-stack, futuristic dark-tech interactive portfolio designed for **Sabyasachi Das Biswas**, built using the MERN stack (**MongoDB, Express.js, React, Node.js**).

---

## 🌟 Key Features

1. **⚡ Full-Stack MERN Architecture**:
   - **Express.js & Node.js REST API**: Manages profile, skills, experience, projects, and contact messages.
   - **MongoDB Integration**: Connects to MongoDB via Mongoose. If MongoDB is not running locally, it seamlessly operates on an in-memory & persistent JSON store so the app works **out-of-the-box** without any complex database setup!
   - **React + Vite Frontend**: Responsive UI with custom glassmorphism styling, cyberpunk neon accents, smooth animations, and zero heavy external frame dependencies.

2. **🤖 Interactive AI & Embedded Project Simulators**:
   - **Eye Tracker Virtual Keyboard Visualizer**: Interactive canvas tracking gaze coordinates and simulating eye-blink clicks based on MediaPipe landmarks.
   - **YOLOv8 Edge Drone Detection Feed**: Real-time camera stream simulation rendering bounding boxes, FPS metrics, latency, and Raspberry Pi 4 hardware telemetry.

3. **➕ Dynamic "Add Project" Admin Modal**:
   - Fulfills your requirement to easily submit new projects! Click **`+ Add Project`** in the top navigation to add new projects directly into the live backend API and database.

4. **💻 Interactive Developer CLI Terminal (`sabya@dev-box:~$`)**:
   - Press the **`CLI`** button in the header to launch an interactive terminal. Type commands like `help`, `whoami`, `skills`, `projects`, `experience`, `education`, `contact`, or `clear`.

5. **📄 Print & Save PDF Resume**:
   - High-fidelity clean resume viewer formatted matching your official resume, with one-click print/PDF export.

---

## 🛠️ Quick Start Guide

### Option 1: Start Both Backend & Frontend in One Command (Recommended)

Open your terminal in `d:/current working project/Portfolio` and run:

```bash
npm run dev
```

This will automatically launch:
- 🚀 **Express Backend API**: `http://localhost:5000`
- 💻 **React Frontend Client**: `http://localhost:3000`

---

### Option 2: Run Backend and Frontend Separately

#### 1. Start Express Backend API
```bash
cd server
npm start
```
*Backend runs on `http://localhost:5000`*

#### 2. Start React Frontend Client
```bash
cd client
npm run dev
```
*Frontend runs on `http://localhost:3000`*

---

## 🗄️ MongoDB Setup (Optional)

- The backend will look for MongoDB at `mongodb://127.0.0.1:27017/sabyasachi_portfolio`.
- You can specify a custom MongoDB URI (e.g. MongoDB Atlas) by creating a `.env` file inside `server/`:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/sabyasachi_portfolio
```

*Note: If MongoDB is offline, the app automatically switches to persistent JSON storage in `server/data/initialData.json` so no data is ever lost.*

---

## 📡 API Endpoints Summary

- `GET /api/profile` - Fetch profile summary & details
- `GET /api/skills` - Fetch categorized technical skills
- `GET /api/experience` - Fetch Smart Eye, IIT Guwahati & MeitY internships
- `GET /api/education` - Fetch academic history
- `GET /api/projects` - Fetch project list (supports `?category=AI/ML`)
- `POST /api/projects` - Add a new project dynamically
- `POST /api/contact` - Send contact message
