import React, { useState } from 'react';
import { Github, Linkedin, Mail, ArrowRight, Download, Terminal, MapPin, Award } from 'lucide-react';
import './Hero.css';

// Callouts: heading (handwritten), pill text, and the text it swaps to when tapped.
const NOTES = [
  { id: 'n1', title: 'Full-Stack Developer', pill: 'React · Node · MongoDB', alt: 'Express · Socket.io · REST APIs' },
  { id: 'n2', title: 'ML Intern', pill: 'Smart Eye · vision', alt: 'YOLOv8 · OpenCV · Edge AI' },
  { id: 'n3', title: 'Football', pill: 'off the clock', alt: 'edit this line' },
  { id: 'n4', title: 'Stay Fit', pill: 'lift · repeat', alt: 'edit this line' },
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
                {/* userSpaceOnUse so perfectly horizontal lines are not clipped away by the filter */}
                <filter id="sk-rough" filterUnits="userSpaceOnUse" x="0" y="0" width="560" height="520">
                  <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed="7" result="n" />
                  <feDisplacementMap in="SourceGraphic" in2="n" scale="2.5" />
                </filter>
              </defs>

              <path className="sk-blob" d="M100 300 C70 190 170 80 290 86 C410 92 510 170 502 290 C496 390 410 452 290 452 C190 450 120 390 100 300Z" />
              <ellipse className="sk-shadow" cx="280" cy="472" rx="215" ry="10" />

              <g className="sk-spark">
                <path d="M110 215 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4z" />
                <path className="o" d="M536 340 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3z" />
                <circle cx="300" cy="104" r="3" /><circle className="o" cx="92" cy="140" r="3" /><circle cx="540" cy="190" r="2.5" />
              </g>

              {/* chair (behind the boy) */}
              <g className="sk-art">
                <path className="fill" d="M144 250 L158 250 L168 372 L154 372Z" />
                <rect className="fill" x="150" y="372" width="116" height="10" rx="4" />
                <path className="ln" d="M162 382 V468 M254 382 V468" />
              </g>

              {/* boy: torso, neck, head */}
              <g className="sk-art">
                <path className="fill-b" d="M180 370 C174 330 176 286 190 252 C196 244 214 240 232 244 C248 264 252 322 240 370Z" />
                <path className="ln" d="M200 248 C208 262 226 262 236 248 M210 268 v22 M224 268 v18 M186 336 C204 346 228 346 244 336" />
                <path className="fill-s" d="M209 226 H227 V250 H209Z" />
                {/* ear + head */}
                <circle className="fill-s" cx="218" cy="198" r="30" />
                <circle className="fill-s" cx="203" cy="206" r="6" />
                <path className="ln" d="M247 198 q9 6 0 13" />
                {/* hair */}
                <path className="hair" d="M187 196 C178 154 208 134 240 142 C258 146 264 166 255 182 C246 170 232 166 214 170 C200 174 192 184 187 196Z" />
                {/* glasses, brow, smile */}
                <circle className="ln b" cx="238" cy="198" r="9" />
                <path className="ln b" d="M229 198 H210" />
                <path className="ln" d="M231 185 q8 -5 15 0 M236 219 q8 4 14 -2" />
              </g>

              {/* legs: outlined limb = ink stroke under a coloured stroke */}
              <g className="limb">
                <path className="o-ink" d="M200 360 H284 V440" />
                <path className="o-jeans" d="M200 360 H284 V440" />
              </g>
              <g className="sk-art">
                <path className="fill-o" d="M262 436 H306 C320 436 324 458 314 466 H262Z" />
                <path className="ln" d="M266 456 H314" />
              </g>

              {/* table */}
              <g className="sk-art">
                <path className="ln" d="M322 344 V468 M478 344 V468" />
                <rect className="fill" x="296" y="330" width="206" height="14" rx="5" />
              </g>

              {/* laptop */}
              <g className="sk-art">
                <path className="fill-b" d="M404 320 L426 236 L460 242 L436 324Z" />
                <path className="ln o" d="M431 256 H447" />
                <path className="ln b" d="M428 266 H444" />
                <path className="ln" d="M426 276 H437 M424 286 H442" />
                <rect className="fill" x="326" y="320" width="86" height="10" rx="3" />
              </g>

              {/* arm over the table */}
              <g className="limb">
                <path className="o-ink" d="M226 266 L252 322 H316" />
                <path className="o-sleeve" d="M226 266 L252 322 H316" />
              </g>
              <g className="sk-art">
                <circle className="fill-s" cx="324" cy="322" r="9" />
              </g>

              {/* chai cup */}
              <g className="sk-art">
                <ellipse className="fill" cx="470" cy="332" rx="24" ry="4" />
                <path className="fill" d="M452 306 H486 L482 330 H456Z" />
                <path className="ln o" d="M454 316 H484" />
                <path className="ln" d="M486 312 q14 2 -2 14" />
              </g>
              <g className="sk-steam">
                <path d="M462 296 q-7 -9 0 -17 q7 -8 0 -16" />
                <path d="M476 296 q-7 -9 0 -17 q7 -8 0 -16" />
              </g>

              {/* football (right) */}
              <g className="sk-art">
                <circle className="fill" cx="530" cy="440" r="28" />
                <path className="fill-d" d="M530 430 L539 436.5 L535.6 447 L524.4 447 L521 436.5Z" />
                <path className="ln" d="M530 430 V412 M539 436.5 L556 431 M535.6 447 L546 462 M524.4 447 L514 462 M521 436.5 L504 431" />
              </g>

              {/* dumbbell (left) */}
              <g className="sk-art">
                <rect className="fill-o" x="20" y="424" width="14" height="44" rx="4" />
                <rect className="fill-o" x="34" y="432" width="9" height="28" rx="3" />
                <rect className="fill-d" x="43" y="442" width="44" height="8" rx="3" />
                <rect className="fill-o" x="87" y="432" width="9" height="28" rx="3" />
                <rect className="fill-o" x="96" y="424" width="14" height="44" rx="4" />
              </g>

              <path className="ln floor" d="M10 470 H550" />

              {/* hand-drawn arrows: shaft + head */}
              <g className="sk-arrows" aria-hidden="true">
                <path className="shaft a1" d="M150 92 C172 96 188 122 194 150" />
                <path className="head a1" d="M197 138 L194 150 L186 141" />
                <path className="shaft a2" d="M452 118 C458 160 452 200 447 230" />
                <path className="head a2" d="M455 221 L447 230 L443 219" />
                <path className="shaft a3" d="M446 420 C466 416 484 424 500 434" />
                <path className="head a3" d="M494 424 L500 434 L488 433" />
                <path className="shaft a4" d="M56 378 C48 392 34 404 27 420" />
                <path className="head a4" d="M36 412 L27 420 L26 408" />
                <path className="shaft a5" d="M524 232 C528 262 510 288 488 302" />
                <path className="head a5" d="M500 301 L488 302 L494 291" />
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
