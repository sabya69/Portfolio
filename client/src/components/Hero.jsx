import React, { useState } from 'react';
import { Github, Linkedin, Mail, ArrowRight, Download, Terminal, MapPin, Award } from 'lucide-react';
import './Hero.css';

// Callouts: heading (handwritten), pill text, and the text it swaps to when tapped.
const NOTES = [
  { id: 'n1', title: 'Full-Stack Developer', pill: 'React · Node · MongoDB', alt: 'Express · Socket.io · REST APIs' },
  { id: 'n2', title: 'ML Intern', pill: 'Smart Eye · vision', alt: 'YOLOv8 · OpenCV · Edge AI' },
  { id: 'n3', title: 'Football', pill: 'off the clock', alt: 'edit this line' },
  { id: 'n4', title: 'Stay Fit', pill: 'strength · routine', alt: 'edit this line' },
  { id: 'n5', title: 'Chai Time', pill: 'fuel for code', alt: 'edit this line' },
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

            <p className="sk-role">Full-stack &amp; AI/ML engineer.</p>

            <div className="sk-meta">
              <span><MapPin size={16} color="var(--primary)" /> {profile.location}</span>
              <span><Award size={16} color="var(--accent-emerald)" /> B.Tech CSE · Tripura University · SGPA 8.0</span>
            </div>

            <div className="sk-actions">
              <a href="#projects" className="btn-primary">Explore Work <ArrowRight size={18} /></a>
              <a href="#resume" className="btn-secondary"><Download size={18} /> Resume</a>
              <button onClick={onOpenTerminal} className="btn-secondary" style={{ fontFamily: 'var(--font-mono)' }}>
                <Terminal size={17} color="var(--primary)" /> CLI
              </button>
            </div>

            <div className="sk-links">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="pill-tag" style={{ textDecoration: 'none' }}><Github size={15} /> GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="pill-tag" style={{ textDecoration: 'none' }}><Linkedin size={15} /> LinkedIn</a>
              <a href={`mailto:${profile.email}`} className="pill-tag" style={{ textDecoration: 'none' }}><Mail size={15} /> Email</a>
            </div>
          </div>

          {/* Right: one scene (560 x 520). Art, arrows and callouts share these coordinates. */}
          <div className="sk-stage">
            <svg className="sk-scene" viewBox="0 0 560 520" role="img"
              aria-label="Sketch of a boy sitting at a table with a laptop and a cup of chai, with a dumbbell on one side and a football on the other">
              <defs>
                <filter id="sk-rough">
                  <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed="7" result="n" />
                  <feDisplacementMap in="SourceGraphic" in2="n" scale="2.5" />
                </filter>
              </defs>

              <path className="sk-blob" d="M100 300 C70 190 170 80 290 86 C410 92 510 170 502 290 C496 390 410 452 290 452 C190 450 120 390 100 300Z" />
              <ellipse className="sk-shadow" cx="280" cy="472" rx="215" ry="10" />

              <g className="sk-spark">
                <path d="M110 215 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4z" />
                <path className="o" d="M520 330 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3z" />
                <circle cx="300" cy="104" r="3" /><circle className="o" cx="92" cy="140" r="3" /><circle cx="540" cy="190" r="2.5" />
              </g>

              {/* ---- chair (behind the boy) ---- */}
              <g className="sk-art">
                <path className="fill" d="M146 252 L158 252 L166 368 L154 368Z" />
                <path className="ln" d="M160 378 V468 M246 378 V468" />
              </g>

              {/* ---- boy ---- */}
              <g className="sk-art">
                {/* back arm hidden; torso */}
                <path className="fill-b" d="M176 368 C168 322 172 274 188 240 L238 240 C250 278 248 328 242 368Z" />
                <path className="ln" d="M196 242 C206 258 226 258 236 242 M206 262 v22 M220 262 v18 M184 330 C200 340 226 340 240 330" />
                {/* head */}
                <circle className="fill" cx="214" cy="200" r="31" />
                <path className="ln" d="M244 198 L254 210 L244 212" />
                <path className="hair" d="M184 196 C176 152 214 134 244 150 C258 158 254 178 248 188 C238 172 218 166 200 172 C192 174 188 182 184 196Z" />
                <circle className="ln b" cx="236" cy="200" r="9" />
                <path className="ln b" d="M227 200 H214" />
                <path className="ln" d="M238 224 q8 4 14 -3" />
                {/* seat */}
                <rect className="fill" x="150" y="368" width="108" height="10" rx="4" />
                {/* thigh + shin + sneaker */}
                <path className="fill-j" d="M190 344 H292 V368 H190Z" />
                <path className="fill-j" d="M268 366 L272 448 H302 L298 366Z" />
                <path className="fill-o" d="M262 448 H314 C320 448 322 460 314 466 H262Z" />
                <path className="ln" d="M266 458 H312" />
              </g>

              {/* ---- table ---- */}
              <g className="sk-art">
                <path className="ln" d="M322 340 V468 M470 340 V468" />
                <rect className="fill" x="296" y="326" width="198" height="14" rx="5" />
              </g>

              {/* ---- laptop ---- */}
              <g className="sk-art">
                <path className="fill-b" d="M396 316 L418 232 L452 238 L428 320Z" />
                <path className="ln o" d="M423 252 H438" />
                <path className="ln b" d="M420 262 H434" />
                <path className="ln" d="M418 272 H430 M415 282 H434" />
                <rect className="fill" x="318" y="316" width="86" height="10" rx="3" />
              </g>

              {/* ---- arm over the table (in front of laptop base) ---- */}
              <g className="sk-art">
                <path className="fill-b" d="M212 248 C248 250 268 288 272 312 L312 316 L310 332 L264 328 C240 308 224 280 206 264Z" />
                <circle className="fill" cx="318" cy="322" r="8" />
              </g>

              {/* ---- chai cup ---- */}
              <g className="sk-art">
                <ellipse className="fill" cx="458" cy="328" rx="24" ry="4" />
                <path className="fill" d="M440 302 H474 L470 326 H444Z" />
                <path className="ln o" d="M442 312 H472" />
                <path className="ln" d="M474 308 q16 2 -2 14" />
              </g>
              <g className="sk-steam">
                <path d="M450 292 q-7 -9 0 -17 q7 -8 0 -16" />
                <path d="M464 292 q-7 -9 0 -17 q7 -8 0 -16" />
              </g>

              {/* ---- football (right) ---- */}
              <g className="sk-art">
                <circle className="fill" cx="526" cy="440" r="28" />
                <path className="fill-d" d="M526 430 L535 436.5 L531.6 447 L520.4 447 L517 436.5Z" />
                <path className="ln" d="M526 430 V412 M535 436.5 L552 431 M531.6 447 L542 462 M520.4 447 L510 462 M517 436.5 L500 431" />
              </g>

              {/* ---- dumbbell (left) ---- */}
              <g className="sk-art">
                <rect className="fill-o" x="20" y="424" width="14" height="44" rx="4" />
                <rect className="fill-o" x="34" y="432" width="9" height="28" rx="3" />
                <path className="ln" d="M43 446 H87" />
                <rect className="fill-o" x="87" y="432" width="9" height="28" rx="3" />
                <rect className="fill-o" x="96" y="424" width="14" height="44" rx="4" />
              </g>

              <path className="ln floor" d="M10 470 H550" />

              {/* hand-drawn arrows: shaft + head */}
              <g className="sk-arrows" aria-hidden="true">
                <path className="shaft a1" d="M150 92 C168 96 180 122 186 158" />
                <path className="head a1" d="M190 147 L186 158 L179 148" />
                <path className="shaft a2" d="M452 118 C458 160 452 200 446 226" />
                <path className="head a2" d="M454 217 L446 226 L443 214" />
                <path className="shaft a3" d="M446 414 C466 410 480 418 496 432" />
                <path className="head a3" d="M492 421 L496 432 L484 429" />
                <path className="shaft a4" d="M60 382 C52 392 46 404 46 420" />
                <path className="head a4" d="M52 409 L46 420 L40 409" />
                <path className="shaft a5" d="M510 270 C506 284 494 292 476 298" />
                <path className="head a5" d="M488 300 L476 298 L484 289" />
              </g>
            </svg>

            {NOTES.map((n, i) => (
              <button key={n.id} className={`sk-note sk-n${i + 1}`}
                onClick={() => setFlipped((f) => ({ ...f, [n.id]: !f[n.id] }))}>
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
