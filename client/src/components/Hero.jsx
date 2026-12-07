import React, { useState } from 'react';
import { Github, Linkedin, Mail, ArrowRight, Download, Terminal, MapPin, Award } from 'lucide-react';
import './Hero.css';

// Each callout: heading (handwritten), detail pill, and the text it swaps to when tapped.
const NOTES = [
  { id: 'n1', cls: 'sk-n1', title: 'Full-Stack Developer', pill: 'React · Node · MongoDB', alt: 'Express · Socket.io · REST APIs' },
  { id: 'n2', cls: 'sk-n2', title: 'ML Intern', pill: 'Smart Eye · computer vision', alt: 'Currently shipping ML features' },
  { id: 'n3', cls: 'sk-n3', title: 'Edge AI Researcher', pill: 'IIT Guwahati · YOLOv8 · Pi', alt: 'Quantized models on Raspberry Pi' },
  { id: 'n4', cls: 'sk-n4', title: 'Data Engineer', pill: 'MeitY · Flask · MongoDB', alt: 'Multi-threaded web crawler' },
];

export default function Hero({ profile, onOpenTerminal }) {
  const [flipped, setFlipped] = useState({});
  if (!profile) return null;

  const [first, ...rest] = profile.name.split(' ');

  return (
    <section id="hero" className="sk-hero">
      <div className="container">
        <div className="sk-grid">

          {/* Left: name + actions */}
          <div className="sk-intro">
            <span className="status-chip"><span className="dot"></span>Currently ML Intern at Smart Eye</span>

            <h1 className="sk-name">
              <span className="u">{first}
                <svg viewBox="0 0 200 16" preserveAspectRatio="none" aria-hidden="true"><path d="M2 10 C 40 2, 70 14, 110 8 S 170 4, 198 9" /></svg>
              </span>
              <br />{rest.join(' ')}
            </h1>

            <p className="sk-role">Full-stack developer & AI/ML systems engineer.</p>

            <div className="sk-meta">
              <span><MapPin size={16} color="var(--primary)" /> {profile.location}</span>
              <span><Award size={16} color="var(--accent-emerald)" /> B.Tech CSE, Tripura University · SGPA 8.0</span>
            </div>

            <div className="sk-actions">
              <a href="#projects" className="btn-primary">Explore Work <ArrowRight size={18} /></a>
              <a href="#resume" className="btn-secondary"><Download size={18} /> Resume</a>
              <button onClick={onOpenTerminal} className="btn-secondary" style={{ fontFamily: 'var(--font-mono)' }}>
                <Terminal size={17} color="var(--primary)" /> CLI Mode
              </button>
            </div>

            <div className="sk-links">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="pill-tag" style={{ textDecoration: 'none' }}><Github size={15} /> GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="pill-tag" style={{ textDecoration: 'none' }}><Linkedin size={15} /> LinkedIn</a>
              <a href={`mailto:${profile.email}`} className="pill-tag" style={{ textDecoration: 'none' }}><Mail size={15} /> Email</a>
            </div>
          </div>

          {/* Right: sketch stage */}
          <div className="sk-stage">
            <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
              <filter id="sk-rough">
                <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="4" result="n" />
                <feDisplacementMap in="SourceGraphic" in2="n" scale="3" />
              </filter>
            </svg>

            {/* PLACEHOLDER doodle: replace this <svg> with your own line-art illustration */}
            <svg className="sk-art" viewBox="0 0 400 440" role="img" aria-label="Sketch of a developer desk with laptop, rocket and coffee">
              <g className="sk-rocket">
                <path className="sk-line o" d="M70 120 c-18 -26 -18 -58 0 -84 c18 26 18 58 0 84z" />
                <circle className="sk-line o" cx="70" cy="70" r="7" />
                <path className="sk-line o" d="M52 100 l-14 20 l20 -6 M88 100 l14 20 l-20 -6" />
              </g>
              <path className="sk-line" d="M120 330 l22 -130 h170 l22 130 z" />
              <path className="sk-line" d="M96 330 h340 l-12 22 h-316 z" />
              <path className="sk-line b" d="M170 230 l20 -6 M170 252 l60 -8 M170 274 l40 -4" />
              <path className="sk-line" d="M150 352 l-10 70 M400 352 l10 70" />
              <path className="sk-line" d="M330 300 h36 l-4 34 h-28 z M366 308 q14 2 0 18" />
            </svg>

            <svg className="sk-arrows" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path className="a1" d="M22 16 C 22 22, 24 28, 28 33" />
              <path className="a2" d="M84 32 C 74 32, 68 36, 64 42" />
              <path className="a3" d="M82 80 C 74 80, 68 76, 62 72" />
            </svg>

            {NOTES.map((n) => (
              <button
                key={n.id}
                className={`sk-note ${n.cls}`}
                onClick={() => setFlipped((f) => ({ ...f, [n.id]: !f[n.id] }))}
              >
                <span className="t">{n.title}</span>
                <span className="p">{flipped[n.id] ? n.alt : n.pill}</span>
              </button>
            ))}
          </div>

        </div>
        <p className="sk-hint">sketching: <b>the next launch</b> · tap any note</p>
      </div>
    </section>
  );
}
