import React, { useMemo, useState } from 'react';
import './IdCards.css';

// Edit these cards freely. Front = who/where/when, back (after a click) = the tech stack.
const CARDS = [
  {
    key: 'tu',
    org: 'TRIPURA UNIVERSITY',
    sub: 'Computer Science & Engineering',
    role: 'B.Tech CSE · Student',
    period: '2023 – 2027',
    color: '#5271ff',
    stamp: 'ENROLLED',
    footer: 'STUDENT · 2027',
    lanyard: 'TRIPURA UNIVERSITY · B.TECH CSE · ',
    stack: ['C', 'C++', 'Java', 'Python', 'JavaScript', 'MongoDB', 'MySQL', 'React'],
    notes: ['B.Tech in Computer Science Engineering', 'SGPA 8.0 · Agartala, Tripura'],
  },
  {
    key: 'iitg',
    org: 'IIT GUWAHATI',
    sub: 'Research internship · Edge AI',
    role: 'Research Intern',
    period: 'Jun – Aug 2026',
    color: '#ff6b35',
    stamp: 'COMPLETED',
    footer: 'RESEARCH · 2026',
    lanyard: 'IIT GUWAHATI · RESEARCH INTERN · ',
    stack: ['YOLOv8', 'Python', 'OpenCV', 'Raspberry Pi', 'Linux CLI', 'SSH', 'Serial Comm', 'Quantization'],
    notes: ['Real-time drone detection on edge hardware', 'Quantized models for low-latency inference'],
  },
  {
    key: 'se',
    org: 'SMART EYE',
    sub: 'SmartEye3i Technologies · Assistive tech',
    role: 'ML Intern',
    period: 'Sep 2026 – Present',
    color: '#0f9d8a',
    stamp: 'ACTIVE',
    footer: 'ENGINEER · 2026',
    lanyard: 'SMART EYE · ML INTERN · ',
    stack: ['Computer Vision', 'Deep Learning', 'Edge AI', 'Python', 'Real-time Inference', 'Embedded HW'],
    notes: ['Building PathPal, an AI smart eye for visually impaired users', 'Optimizing vision models for low-latency inference'],
  },
];

// Deterministic barcode so it looks the same on every render.
function Barcode({ seed }) {
  const bars = useMemo(() => {
    let s = 0;
    for (let i = 0; i < seed.length; i++) s = (s * 31 + seed.charCodeAt(i)) >>> 0;
    const out = [];
    let x = 0;
    while (x < 236) {
      s = (s * 1664525 + 1013904223) >>> 0;
      const w = 1 + (s % 4);
      const gap = 1 + ((s >> 8) % 3);
      out.push({ x, w });
      x += w + gap;
    }
    return out;
  }, [seed]);
  return (
    <svg className="idc-barcode" viewBox="0 0 236 40" preserveAspectRatio="none" aria-hidden="true">
      {bars.map((b, i) => <rect key={i} x={b.x} y="0" width={b.w} height="40" />)}
    </svg>
  );
}

export default function IdCards({ profile }) {
  const [flipped, setFlipped] = useState({});
  const name = (profile && profile.name) || 'Sabyasachi Das Biswas';
  const parts = name.split(' ');
  const initials = (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();

  const toggle = (k) => setFlipped((f) => ({ ...f, [k]: !f[k] }));

  return (
    <section id="idcards">
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 30px auto' }}>
          <span className="category-badge">ACCESS BADGES</span>
          <h2 className="section-title">
            My <span style={{ color: 'var(--primary)' }}>ID Cards</span>
          </h2>
          <p className="section-subtitle">
            College, research and industry, one badge each. Click a card to flip it and see the stack behind it.
          </p>
        </div>

        <div className="idc-board">
          <div className="idc-rail" aria-hidden="true" />

          <div className="idc-row">
            {CARDS.map((c, i) => {
              const on = !!flipped[c.key];
              return (
                <div className="idc-slot" key={c.key} style={{ '--c': c.color, '--d': `${i * -1.7}s` }}>
                  <div className="idc-ring" aria-hidden="true" />
                  <div className="idc-lanyard" aria-hidden="true"><span>{c.lanyard.repeat(3)}</span></div>
                  <div className="idc-clip" aria-hidden="true" />

                  <div
                    className={`idc-card${on ? ' flipped' : ''}`}
                    role="button"
                    tabIndex={0}
                    aria-pressed={on}
                    aria-label={`${c.org} ID card. Press to ${on ? 'see the front' : 'see the tech stack'}.`}
                    onClick={() => toggle(c.key)}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(c.key); } }}
                  >
                    <div className="idc-inner">
                      {/* FRONT */}
                      <div className="idc-face idc-front">
                        <div className="idc-band">
                          <div className="idc-org">{c.org}</div>
                          <div className="idc-sub">{c.sub}</div>
                        </div>
                        <div className="idc-avatar">{initials}</div>
                        <div className="idc-name">{name}</div>
                        <div className="idc-role">{c.role}</div>
                        <div className="idc-period">{c.period}</div>
                        <div className="idc-divider" />
                        <div className="idc-label">ACCESS</div>
                        <div className="idc-access">{c.stack.slice(0, 4).join(' · ').toLowerCase()}</div>
                        <div className="idc-stamp">{c.stamp}</div>
                        <Barcode seed={c.key + name} />
                        <div className="idc-foot">{c.footer}</div>
                        <div className="idc-hint">click to flip ↻</div>
                      </div>

                      {/* BACK: the stack */}
                      <div className="idc-face idc-backface">
                        <div className="idc-mag" />
                        <div className="idc-back-body">
                          <div className="idc-back-title">{c.org}</div>
                          <div className="idc-label">TECH STACK</div>
                          <div className="idc-chips">
                            {c.stack.map((s) => <span key={s} className="idc-chip">{s}</span>)}
                          </div>
                          <div className="idc-label" style={{ marginTop: 16 }}>NOTES</div>
                          <ul className="idc-notes">
                            {c.notes.map((n) => <li key={n}>{n}</li>)}
                          </ul>
                        </div>
                        <div className="idc-hint idc-hint-back">click to flip back ↻</div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
