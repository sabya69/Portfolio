import React from 'react';
import { Zap, Target, Cpu } from 'lucide-react';
import './Architecture.css';

// nodes: [line 1, line 2]; links: label on each arrow; metrics: [value, label]
export const ARCHITECTURE = {
  'proj-6': {
    nodes: [['Start', 'URL'], ['Crawler', 'Threads'], ['MongoDB', 'Storage'], ['Flask', 'Report']],
    links: ['Seed link', 'Page data', 'Crawl metrics'],
    metrics: [['Multi-threaded', 'Crawling'], ['Broken links', 'Automated detection'], ['MeitY', 'Built for']],
  },
  'proj-2': {
    nodes: [['Camera', 'Feed'], ['OpenCV', 'Processing'], ['YOLOv8 on', 'Raspberry Pi'], ['Drone', 'Alert']],
    links: ['Video stream', 'Frames', 'Detections'],
    metrics: [['Real-time', 'Drone detection'], ['Quantized', 'Model optimisation'], ['Raspberry Pi 4/5', 'Edge hardware']],
  },
  'proj-1': {
    nodes: [['Webcam', 'Feed'], ['MediaPipe', 'Landmarks'], ['Smoothing', 'Filter'], ['PyAutoGUI', 'Control']],
    links: ['Video', 'Gaze points', 'Cursor position'],
    metrics: [['Hands-free', 'Cursor and typing'], ['Blink', 'To click'], ['Calibrated', 'Gaze mapping']],
  },
  'proj-3': {
    nodes: [['Browser', 'Client'], ['Socket.io', 'Channel'], ['Express', 'Server'], ['MongoDB', 'History']],
    links: ['Messages', 'Events', 'Save'],
    metrics: [['Real-time', 'Two-way messaging'], ['Private + group', 'Chat rooms'], ['Persistent', 'Message history']],
  },
  'proj-4': {
    nodes: [['Web', 'Dashboard'], ['REST', 'API'], ['Role', 'Check'], ['MongoDB', 'Data']],
    links: ['Requests', 'Auth', 'CRUD'],
    metrics: [['Full CRUD', 'Tasks and inventory'], ['Role-based', 'Access control'], ['Live', 'Task dashboard']],
  },
  'proj-5': {
    nodes: [['HTML, CSS,', 'JavaScript'], ['Vercel', 'Hosting'], ['Lab', 'Visitors']],
    links: ['Deploy', 'Serve'],
    metrics: [['Responsive', 'Layout'], ['CoRE Lab', 'IIT Guwahati'], ['Vercel', 'Deployment']],
  },
  'proj-7': {
    nodes: [['Webcam', 'Feed'], ['YOLOv8 +', 'OpenCV'], ['Node.js', 'Backend'], ['React', 'Alerts']],
    links: ['Video', 'Detections', 'Events'],
    metrics: [['Real-time', 'Face detection'], ['Gaze', 'Tracking'], ['Anomaly', 'Detection']],
  },
};

const TONES = ['#6d5ce8', '#3b82f6', '#0d9488', '#64748b'];
const ICONS = [Zap, Target, Cpu];

export function ArchitectureDiagram({ data, image, title }) {
  return (
    <div className="ar-canvas">
      {image && <img className="ar-thumb" src={image} alt={`${title} preview`} />}
      <ol className="ar-flow" aria-label="System architecture">
        {data.nodes.map(([a, b], i) => (
          <React.Fragment key={a + b}>
            {i > 0 && <li className="ar-link"><span>{data.links[i - 1]}</span></li>}
            <li className="ar-node" style={{ '--t': TONES[i % TONES.length] }}>{a}<br />{b}</li>
          </React.Fragment>
        ))}
      </ol>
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
