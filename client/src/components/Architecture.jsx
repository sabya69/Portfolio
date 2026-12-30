import React from 'react';
import { Zap, Target, Cpu } from 'lucide-react';
import './Architecture.css';

// stages: [title, tool, description, what it passes on]; extra: a supporting part outside the main flow
export const ARCHITECTURE = {
  'proj-6': {
    stages: [
      ["Take the start URL", "Flask", "The web interface accepts the site to analyse and starts a crawl.", "Seed link"],
      ["Crawl pages in parallel", "Python multithreading", "Several threads fetch pages at once and follow links down the site hierarchy.", "Page HTML"],
      ["Parse and audit", "BeautifulSoup", "Extracts structured data and links, and flags broken links and markup issues such as missing alt text.", "Results and metadata"],
      ["Store the crawl", "MongoDB", "Keeps crawl history, metrics and page metadata for later analysis.", "Stored records"],
      ["Report", "Flask", "Shows the hierarchy tree, visited pages, broken links and markup issues.", ""],
    ],
    metrics: [['Multi-threaded', 'Crawling'], ['Broken links', 'Automated detection'], ['MeitY', 'Built for']],
  },
  'proj-2': {
    stages: [
      ["Capture video", "Camera", "Provides live frames of the sky, in changing lighting conditions.", "Video stream"],
      ["Prepare frames", "OpenCV", "Reads the stream and prepares each frame for the model.", "Frames"],
      ["Detect drones", "Quantized YOLOv8", "Finds aerial drones in each frame. Quantization raises the frame rate on small hardware.", "Detections"],
      ["Show the result", "Python", "Reports the drones found in the live feed.", ""],
    ],
    extra: ["Edge deployment", "Runs on a Raspberry Pi 4/5 under Linux, managed over SSH, with serial communication to embedded hardware."],
    metrics: [['Real-time', 'Drone detection'], ['Quantized', 'Model optimisation'], ['Raspberry Pi 4/5', 'Edge hardware']],
  },
  'proj-1': {
    stages: [
      ["Start and calibrate", "Webcam", "First-time users are calibrated automatically. Returning users load their saved settings.", "Live video"],
      ["Track eyes and blinks", "MediaPipe + OpenCV", "Facial landmarks give the gaze direction and detect deliberate blinks.", "Gaze and blink signals"],
      ["Steady the cursor", "Smoothing filter", "Maps gaze to screen coordinates and reduces jitter. A blink becomes a click.", "Cursor position and clicks"],
      ["Type on screen", "Virtual keyboard", "Keyboard fills 60% of the screen (QWERTY, A–Z or clustered) and typed text the other 40%.", "Typed text"],
      ["Run commands", "PyAutoGUI", "Drives the cursor and keys, and turns predefined keywords into app launches and system actions.", ""],
    ],
    extra: ["Saved in the background", "Calibration settings are kept as a user profile, and typed text is saved automatically."],
    metrics: [['Hands-free', 'Cursor and typing'], ['Blink', 'To click'], ['Calibrated', 'Gaze mapping']],
  },
  'proj-3': {
    stages: [
      ["Sign in and chat", "HTML, CSS, JavaScript", "Responsive front end with login, private chats, group rooms and typing indicators.", "Messages and events"],
      ["Deliver in real time", "Socket.io", "Two-way channel that sends messages, typing and online status with low delay.", "Socket events"],
      ["Handle the logic", "Node.js + Express", "Authenticates users and routes each message to the right person or room.", "Message records"],
      ["Keep the history", "MongoDB", "Stores users and conversations so messages are still there on the next visit.", ""],
    ],
    metrics: [['Real-time', 'Two-way messaging'], ['Private + group', 'Chat rooms'], ['Persistent', 'Message history']],
  },
  'proj-4': {
    stages: [
      ["Work in the dashboard", "HTML, CSS, JavaScript", "Users manage tasks, products and inventory, and see completed against pending work.", "HTTP requests"],
      ["Check identity and role", "Authentication", "Confirms who is signed in and what their role allows.", "Allowed requests"],
      ["Apply the change", "Express REST API", "Creates, reads, updates and deletes tasks, products and inventory.", "Database queries"],
      ["Store the data", "MongoDB", "Holds users, roles, tasks, products and inventory.", ""],
    ],
    metrics: [['Full CRUD', 'Tasks and inventory'], ['Role-based', 'Access control'], ['Live', 'Task dashboard']],
  },
  'proj-5': {
    stages: [
      ["Build the pages", "HTML, CSS, JavaScript", "Responsive pages for the lab’s research, publications and team members.", "Site files"],
      ["Deploy", "Vercel", "Publishes the site, with a structure the lab can keep updating.", "Live website"],
      ["Visit", "Web browser", "Visitors read about the CoRE Lab on desktop or phone.", ""],
    ],
    metrics: [['Responsive', 'Layout'], ['CoRE Lab', 'IIT Guwahati'], ['Vercel', 'Deployment']],
  },
  'proj-7': {
    stages: [
      ["Watch the candidate", "Webcam", "Captures video while the exam is in progress.", "Video frames"],
      ["Analyse behaviour", "YOLOv8 + OpenCV", "Detects faces, tracks gaze and picks out unusual activity.", "Suspicious events"],
      ["Process events", "Node.js + Express", "Connects the vision results to the exam application.", "Alerts"],
      ["Show the exam and alerts", "React", "Presents the exam and the proctoring alerts.", ""],
    ],
    metrics: [['Real-time', 'Face detection'], ['Gaze', 'Tracking'], ['Anomaly', 'Detection']],
  },
};

const TONES = ['#6d5ce8', '#2563eb', '#0f766e', '#b45309', '#475569'];
const ICONS = [Zap, Target, Cpu];

export function ArchitectureDiagram({ data }) {
  return (
    <div className="ar-canvas">
      <ol className="ar-flow" aria-label="System architecture">
        {data.stages.map(([title, tool, text, output], i) => (
          <li key={title} style={{ '--t': TONES[i % TONES.length] }}>
            <div className="ar-node">
              <span className="ar-step">{i + 1}</span>
              <div>
                <h5>{title} <em>{tool}</em></h5>
                <p>{text}</p>
              </div>
            </div>
            {output && <div className="ar-link">{output}</div>}
          </li>
        ))}
      </ol>
      {data.extra && (
        <div className="ar-extra">
          <b>{data.extra[0]}</b>
          {data.extra[1]}
        </div>
      )}
    </div>
  );
}

export function EngineeringMetrics({ data }) {
  return (
    <div className="ar-metrics">
      <h4>Engineering metrics</h4>
      <div>
        {data.metrics.map(([value, label], i) => {
          const I = ICONS[i];
          return (
            <p key={value}>
              <I size={20} aria-hidden="true" />
              <span><b>{value}</b>{label}</span>
            </p>
          );
        })}
      </div>
    </div>
  );
}
