import React, { useEffect, useRef, useState } from 'react';
import './Mascot.css';
import bodyImg from '../assets/mascot-body.png';
import handImg from '../assets/mascot-hand.png';

// One line per section (ids match the header navigation).
const TOUR = [
  { id: 'hero', msg: "Hello, I'm Sabyasachi! 👋" },
  { id: 'skills', msg: 'These are the tools I work with 🛠️' },
  { id: 'coreshelf', msg: 'Click a book to open that subject 📚' },
  { id: 'experience', msg: 'My internships and research work 💼' },
  { id: 'idcards', msg: 'Pull a card down to scan its stack 🪪' },
  { id: 'projects', msg: 'Pick a project to preview it 🚀' },
  { id: 'github', msg: 'My latest repos and commits 💻' },
  { id: 'resume', msg: 'Here comes my resume 📄' },
  { id: 'contact', msg: "Say hello, I'd love to hear from you ✉️" },
];
const KEY = 'mascot-pos';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
const save = (p) => {
  try { p ? localStorage.setItem(KEY, JSON.stringify(p)) : localStorage.removeItem(KEY); } catch { /* storage blocked */ }
};

export default function Mascot() {
  const root = useRef(null);
  const hand = useRef(null);
  const placed = useRef(load()); // {x, y} once the visitor drops him; null = walks with the scroll
  const drag = useRef(null);
  const [idx, setIdx] = useState(0);
  const [talk, setTalk] = useState(false);
  const [hover, setHover] = useState(false);
  const timer = useRef();

  const announce = () => {
    setTalk(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setTalk(false), 4500);
  };

  useEffect(() => {
    let current = -1;
    const detect = () => {
      let found = 0;
      TOUR.forEach((s, i) => {
        const n = document.getElementById(s.id);
        if (n && n.getBoundingClientRect().top <= window.innerHeight * 0.4) found = i;
      });
      if (found !== current) { current = found; setIdx(found); announce(); }
    };
    window.addEventListener('scroll', detect, { passive: true });
    const first = setTimeout(detect, 900);
    return () => { window.removeEventListener('scroll', detect); clearTimeout(first); clearTimeout(timer.current); };
  }, []);

  // Positions him every frame and keeps him inside the screen.
  useEffect(() => {
    const el = root.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let x, y, raf;
    const tick = () => {
      const w = el.offsetWidth, h = el.offsetHeight;
      const vw = document.documentElement.clientWidth, vh = window.innerHeight;
      const small = vw < 1100;
      const p = Math.min(1, window.scrollY / Math.max(1, document.documentElement.scrollHeight - vh));
      const home = {
        x: small ? 6 : Math.max(8, vw / 2 - 720),
        y: small ? vh - h - 12 : 96 + p * Math.max(0, vh - h - 112),
      };
      const goal = placed.current || home;
      const gx = Math.min(Math.max(0, goal.x), vw - w);
      const gy = Math.min(Math.max(0, goal.y), vh - h);
      const ease = drag.current || reduce || x === undefined ? 1 : 0.1;
      if (!drag.current && el.matches(':hover') && !placed.current) { /* wait while pointed at */ }
      else { x = (x ?? gx) + (gx - (x ?? gx)) * ease; y = (y ?? gy) + (gy - (y ?? gy)) * ease; }
      el.classList.toggle('walking', !drag.current && Math.abs(gy - y) + Math.abs(gx - x) > 4);
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      el.style.setProperty('--shift', `${Math.max(0, 125 - (x + w / 2)) - Math.max(0, x + w / 2 + 125 - vw)}px`);
      el.dataset.pos = y < 90 ? 'below' : 'above';
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, []);

  // Drag the hand to move the arm; drag anywhere else to move him.
  const down = (e) => {
    if (e.button !== 0) return;
    const r = root.current.getBoundingClientRect();
    const isHand = e.target.classList.contains('mc-grip');
    const px = r.left + r.width * 0.837, py = r.top + r.height * 0.455; // wrist
    drag.current = {
      isHand, px, py, moved: false, sx: e.clientX, sy: e.clientY,
      dx: e.clientX - r.left, dy: e.clientY - r.top,
      start: Math.atan2(e.clientY - py, e.clientX - px),
    };
    root.current.setPointerCapture(e.pointerId);
    root.current.classList.add(isHand ? 'posing' : 'dragging');
  };
  const move = (e) => {
    const d = drag.current;
    if (!d) return;
    if (!d.moved && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 5) return;
    d.moved = true;
    if (d.isHand) {
      let a = (Math.atan2(e.clientY - d.py, e.clientX - d.px) - d.start) * 180 / Math.PI;
      a = ((a + 540) % 360) - 180;
      hand.current.style.rotate = `${Math.max(-35, Math.min(35, a))}deg`;
    } else {
      placed.current = { x: e.clientX - d.dx, y: e.clientY - d.dy };
    }
  };
  const up = () => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    root.current.classList.remove('posing', 'dragging');
    hand.current.style.rotate = '';
    if (!d.moved) announce();
    else if (!d.isHand) save(placed.current);
  };

  const reset = () => { placed.current = null; save(null); announce(); };
  const keys = (e) => {
    const step = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key];
    if (e.key === 'Escape') reset();
    if (!step) return;
    e.preventDefault();
    const r = root.current.getBoundingClientRect();
    placed.current = { x: r.left + step[0], y: r.top + step[1] };
    save(placed.current);
  };

  return (
    <div
      ref={root}
      className={`mc${talk || hover ? ' talking' : ''}`}
      tabIndex={0}
      role="group"
      aria-label="Mascot. Drag or use arrow keys to move him. Double-click or press Escape to let him walk again."
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onDoubleClick={reset}
      onKeyDown={keys}
    >
      <div className="mc-bubble" role="status">{hover ? 'Hala Madrid!' : TOUR[idx].msg}</div>
      <div className="mc-figure">
        <img src={bodyImg} alt="Cartoon of Sabyasachi waving" draggable="false" />
        <img ref={hand} className="mc-hand" src={handImg} alt="" draggable="false" />
        <span className="mc-grip" />
      </div>
    </div>
  );
}
