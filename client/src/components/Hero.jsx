import React, { useState } from 'react';
import { Github, Linkedin, Mail, ArrowRight, Download, Terminal, MapPin, Award } from 'lucide-react';
import './Hero.css';

// Each callout: heading (handwritten), detail pill, and the text it swaps to when tapped.
const NOTES = [
  { id: 'n1', cls: 'sk-n1', title: 'Full-Stack Developer', pill: 'React · Node · MongoDB', alt: 'Express · Socket.io · REST APIs' },
  { id: 'n2', cls: 'sk-n2', title: 'ML Intern', pill: 'Smart Eye · vision', alt: 'YOLOv8 · OpenCV · Edge AI' },
  { id: 'n3', cls: 'sk-n3', title: 'Football', pill: 'off the clock', alt: 'edit this line' },
  { id: 'n4', cls: 'sk-n4', title: 'Stay Fit', pill: 'strength · routine', alt: 'edit this line' },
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

            {/* Illustration: developer on the floor with laptop, football and dumbbell.
                Swap this <svg> for your own artwork any time. */}
            <svg className="sk-art" viewBox="0 0 400 440" role="img" aria-label="Sketch of a developer sitting with a laptop, a football and a dumbbell beside him">
              <ellipse className="sk-line" cx="200" cy="404" rx="95" ry="7" strokeDasharray="2 10" />
              <g transform="translate(0,60)">
                {/* head, hair, glasses */}
                <circle className="sk-line" cx="190" cy="120" r="30" />
                <path className="sk-line" d="M161 112 C158 80 198 70 216 90 C224 99 221 108 219 112 M172 98 q10 -8 24 -8" />
                <circle className="sk-line b" cx="208" cy="121" r="8" />
                <path className="sk-line" d="M216 120 l5 -2 M221 124 l5 6 h-5 M176 124 q-6 4 0 10 M182 148 v14 M200 148 v14" />
                {/* torso */}
                <path className="sk-line" d="M174 160 C160 195 156 235 166 264 H236 C240 230 230 190 206 160" />
                {/* arms to laptop */}
                <path className="sk-line" d="M204 168 C240 176 246 206 252 226 L292 244" />
                <path className="sk-line" d="M186 172 C212 192 226 216 244 238 L280 252" />
                {/* crossed legs */}
                <path className="sk-line" d="M166 264 C190 290 240 300 290 296 M290 296 C276 332 200 342 150 332" />
                <path className="sk-line" d="M236 264 C264 292 270 320 232 336 M150 332 q-16 -4 -10 -20 q10 -10 26 -2" />
                {/* laptop (back of lid facing us) */}
                <path className="sk-line" d="M262 278 L352 280 L360 294 L254 294 Z" />
                <path className="sk-line o" d="M310 280 L322 224 L372 228 L360 280 Z" />
                <circle className="sk-line o" cx="343" cy="254" r="5" />
              </g>
              {/* football */}
              <circle className="sk-line" cx="345" cy="390" r="26" />
              <path className="sk-line" d="M345 381 L353.6 387.2 L350.3 397.3 L339.7 397.3 L336.4 387.2 Z M345 381 V364 M353.6 387.2 L369.7 382 M350.3 397.3 L360.3 411 M339.7 397.3 L329.7 411 M336.4 387.2 L320.3 382" />
              {/* dumbbell */}
              <g transform="translate(10,0)">
                <rect className="sk-line o" x="10" y="370" width="12" height="44" rx="4" />
                <rect className="sk-line o" x="22" y="378" width="9" height="28" rx="3" />
                <path className="sk-line o" d="M31 392 H79" />
                <rect className="sk-line o" x="79" y="378" width="9" height="28" rx="3" />
                <rect className="sk-line o" x="88" y="370" width="12" height="44" rx="4" />
              </g>
              {/* floor */}
              <path className="sk-line" d="M10 418 H390" />
            </svg>

            <svg className="sk-arrows" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path className="a1" d="M20 14 C22 28 32 38 44 42" />
              <path className="a2" d="M84 36 C80 44 76 50 73 56" />
              <path className="a3" d="M86 80 C82 81 79 79 77 76" />
              <path className="a4" d="M14 80 C17 80 21 78 24 76" />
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
