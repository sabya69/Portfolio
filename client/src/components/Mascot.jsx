import React, { useEffect, useRef, useState } from 'react';
import './Mascot.css';
import mascotImg from '../assets/mascot.png';

// Tour-guide lines, one per section (ids match the header navigation).
const TOUR = [
  { id: 'hero',       msg: "Hi, I'm your guide! 👋 This is the About section." },
  { id: 'skills',     msg: "Now you're in Skills 🛠️ the tools Sabyasachi works with." },
  { id: 'coreshelf',  msg: 'Core knowledge 📚 click a book to open that subject.' },
  { id: 'experience', msg: 'This is Experience 💼 internships and research work.' },
  { id: 'idcards',    msg: 'ID badges 🪪 click a card to flip it and see the stack.' },
  { id: 'projects',   msg: "Now it's the Projects part 🚀 pick one to preview it." },
  { id: 'github',     msg: 'GitHub Streak 🔥 how consistently he codes.' },
  { id: 'resume',     msg: 'Resume 📄 take a look, or download it.' },
  { id: 'contact',    msg: "Contact ✉️ say hello, he'd love to hear from you!" },

];
const SORRY = 'Hello , How are you ';
const SHOW_MS = 4500; // how long a guide line stays on screen

export default function Mascot() {
  const root = useRef(null);
  const hoverRef = useRef(false);
  const [hovered, setHovered] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [idx, setIdx] = useState(0);
  const guideTimer = useRef();

  const announce = () => {
    setShowGuide(true);
    clearTimeout(guideTimer.current);
    guideTimer.current = setTimeout(() => setShowGuide(false), SHOW_MS);
  };

  // Which section is on screen? Announce it whenever it changes.
  useEffect(() => {
    let current = -1;
    const detect = () => {
      const line = window.innerHeight * 0.4;
      let found = 0;
      TOUR.forEach((s, i) => {
        const node = document.getElementById(s.id);
        if (node && node.getBoundingClientRect().top <= line) found = i;
      });
      if (found !== current) {
        current = found;
        setIdx(found);
        announce();
      }
    };
    window.addEventListener('scroll', detect, { passive: true });
    window.addEventListener('resize', detect);
    const first = setTimeout(detect, 900);
    return () => {
      window.removeEventListener('scroll', detect);
      window.removeEventListener('resize', detect);
      clearTimeout(first);
      clearTimeout(guideTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Fixed on the left edge; slides up and down the screen as the page scrolls.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let y = 96;
    let raf;
    let scrollingUntil = 0;
    const onScroll = () => { scrollingUntil = performance.now() + 250; };
    window.addEventListener('scroll', onScroll, { passive: true });

    const tick = (t) => {
      const h = el.offsetHeight;
      const vh = window.innerHeight;
      const max = Math.max(1, document.documentElement.scrollHeight - vh);
      const p = Math.min(1, Math.max(0, window.scrollY / max));
      const top = 96;                 // just under the header
      const bottom = vh - h - 16;
      const target = top + p * Math.max(0, bottom - top);

      let speed = 0;
      if (!hoverRef.current) {        // cursor on him -> he stops
        const dy = target - y;
        y += dy * (reduce ? 1 : 0.09);
        speed = Math.abs(dy) * 0.09;
      }

      // keep the bubble inside the screen
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      let shift = 0;
      if (cx - 115 < 8) shift = 8 - (cx - 115);
      else if (cx + 115 > window.innerWidth - 8) shift = window.innerWidth - 8 - (cx + 115);

      el.style.transform = `translate3d(0, ${y}px, 0)`;
      el.style.setProperty('--shift', `${shift}px`);
      el.dataset.pos = y < 190 ? 'below' : 'above';
      el.classList.toggle('walking', (speed > 0.5 && !hoverRef.current) || (t < scrollingUntil && !hoverRef.current));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); };
  }, []);

  const setHover = (v) => { hoverRef.current = v; setHovered(v); };
  const visible = hovered || showGuide;

  return (
    <div
      ref={root}
      className={`mc${visible ? ' talking' : ''}`}
      data-pos="above"
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onClick={announce}
    >
      <div className="mc-bubble" role="status" aria-live="polite">
        {hovered ? SORRY : TOUR[idx].msg}
      </div>

      <div className="mc-flip">
        <img className="mc-img" src={mascotImg} alt="Cartoon guide in a Madrid jersey walking his dog" draggable="false" />
      </div>
    </div>
  );
}
