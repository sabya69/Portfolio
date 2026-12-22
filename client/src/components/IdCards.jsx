import React, { useEffect, useMemo, useRef, useState } from 'react';
import './IdCards.css';

// Edit these cards freely. Front = who/where/when, scanned side = the tech stack.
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

// How far (px) the mouse must pull a badge down before it scans.
const PULL_TRIGGER = 35;
const PULL_MAX = 80;

function Badge({ c, i, name, initials }) {
  const [open, setOpen] = useState(false);
  const [used, setUsed] = useState(false); // no beam until the first scan
  const slot = useRef(null);
  const drag = useRef(null);
  const skipClick = useRef(false);

  const toggle = () => { setUsed(true); setOpen((o) => !o); };
  const setPull = (px) => slot.current.style.setProperty('--pull', `${px}px`);

  // A click or key press gives the lanyard a quick tug with a bounce.
  const tug = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = slot.current;
    const opts = { duration: 750, easing: 'ease-out' };
    const move = [0, 46, -12, 7, 0].map((y) => ({ transform: `translateY(${y}px)` }));
    el.querySelector('.idc-card').animate?.(move, opts);
    el.querySelector('.idc-clip').animate?.(move, opts);
    el.querySelector('.idc-lanyard').animate?.([0, 46, -12, 7, 0].map((y) => ({ height: `${84 + y}px` })), opts);
  };

  const onPointerDown = (e) => {
    skipClick.current = false;
    if (e.pointerType === 'touch' || e.button !== 0) return; // touch: tap, so the page still scrolls
    drag.current = { y: e.clientY, pull: 0 };
    e.currentTarget.setPointerCapture(e.pointerId);
    slot.current.classList.add('dragging');
  };
  const onPointerMove = (e) => {
    if (!drag.current) return;
    drag.current.pull = Math.max(0, Math.min(PULL_MAX, e.clientY - drag.current.y));
    setPull(drag.current.pull);
  };
  const endDrag = (cancelled) => {
    if (!drag.current) return;
    const { pull } = drag.current;
    drag.current = null;
    slot.current.classList.remove('dragging');
    setPull(0); // CSS springs it back
    if (pull > 6) skipClick.current = true;
    if (!cancelled && pull >= PULL_TRIGGER) toggle();
  };
  const activate = () => {
    if (skipClick.current) { skipClick.current = false; return; }
    tug();
    toggle();
  };

  return (
    <div className="idc-slot" ref={slot} style={{ '--c': c.color, '--d': `${i * -1.7}s`, '--drop': `${[0.25, 0, 0.5][i] ?? i * 0.2}s` }}>
      <div className="idc-ring" aria-hidden="true" />
      <div className="idc-lanyard" aria-hidden="true"><span>{c.lanyard.repeat(3)}</span></div>
      <div className="idc-clip" aria-hidden="true" />

      <div
        className={`idc-card${open ? ' open' : ''}${used ? ' used' : ''}`}
        role="button"
        tabIndex={0}
        aria-pressed={open}
        aria-label={open ? `${c.org} tech stack: ${c.stack.join(', ')}. ${c.notes.join('. ')}. Press to close.` : `${c.org}, ${c.role}, ${c.period}. Press to scan the tech stack.`}
        onClick={activate}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); skipClick.current = false; activate(); } }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={() => endDrag(false)}
        onPointerCancel={() => endDrag(true)}
      >
        {/* FRONT */}
        <div className="idc-face idc-front" aria-hidden="true">
          <div className="idc-band">
            <div className="idc-org">{c.org}</div>
            <div className="idc-sub">{c.sub}</div>
          </div>
          <img className="idc-avatar" src="/assets/sabya-avatar.png" alt="" draggable="false" />
          <div className="idc-name">{name}</div>
          <div className="idc-role">{c.role}</div>
          <div className="idc-period">{c.period}</div>
          <div className="idc-divider" />
          <div className="idc-label">ACCESS</div>
          <div className="idc-access">{c.stack.slice(0, 4).join(' · ').toLowerCase()}</div>
          <div className="idc-stamp">{c.stamp}</div>
          <Barcode seed={c.key + name} />
          <div className="idc-foot">{c.footer}</div>
          <div className="idc-hint">pull or click to scan ↓</div>
        </div>

        {/* SCANNED SIDE: the stack */}
        <div className="idc-face idc-scanned" aria-hidden="true">
          <div className="idc-back-body">
            <div className="idc-back-title">{c.org}</div>
            <div className="idc-label">TECH STACK</div>
            <div className="idc-chips">
              {c.stack.map((s, n) => <span key={s} className="idc-chip" style={{ '--n': n }}>{s}</span>)}
            </div>
            <div className="idc-label" style={{ marginTop: 16 }}>NOTES</div>
            <ul className="idc-notes">
              {c.notes.map((n) => <li key={n}>{n}</li>)}
            </ul>
          </div>
          <div className="idc-granted">ACCESS GRANTED</div>
          <div className="idc-hint">click to close ↑</div>
        </div>

        <div className="idc-beam" key={String(open)} aria-hidden="true" />
      </div>
    </div>
  );
}

export default function IdCards({ profile }) {
  const [hung, setHung] = useState(false);
  const board = useRef(null);
  const name = (profile && profile.name) || 'Sabyasachi Das Biswas';
  const parts = name.split(' ');
  const initials = (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();

  // Drop the badges from the rail the first time the board is on screen.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) { setHung(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setHung(true); io.disconnect(); }
    }, { threshold: 0.2 });
    io.observe(board.current);
    return () => io.disconnect();
  }, []);

  return (
    <section id="idcards">
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 30px auto' }}>
          <span className="category-badge">ACCESS BADGES</span>
          <h2 className="section-title">
            My <span style={{ color: 'var(--primary)' }}>ID Cards</span>
          </h2>
          <p className="section-subtitle">
            College, research and industry, one badge each. Pull a badge down (or click it) to scan the stack behind it.
          </p>
        </div>

        <div className={`idc-board${hung ? ' hung' : ''}`} ref={board}>
          <div className="idc-rail" aria-hidden="true" />
          <div className="idc-row">
            {CARDS.map((c, i) => <Badge key={c.key} c={c} i={i} name={name} initials={initials} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
