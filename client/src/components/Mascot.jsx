import React, { useEffect, useRef, useState } from 'react';
import './Mascot.css';

const W = 72;   // sprite width  (px)
const H = 144;  // sprite height (px)

export default function Mascot() {
  const root = useRef(null);
  const [talking, setTalking] = useState(false);
  const [fine, setFine] = useState(true); // true = device with a real mouse

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setFine(mq.matches);
    const onChange = (e) => setFine(e.matches);
    mq.addEventListener && mq.addEventListener('change', onChange);
    return () => mq.removeEventListener && mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    let scrolling = false;
    let scrollTimer;
    const onScroll = () => {
      scrolling = true;
      el.classList.add('walking');
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => { scrolling = false; if (!fine) el.classList.remove('walking'); }, 250);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    // Touch devices: no cursor to follow. He stands in the corner and walks while you scroll.
    if (!fine) {
      return () => { window.removeEventListener('scroll', onScroll); clearTimeout(scrollTimer); };
    }

    // Mouse devices: he follows the cursor.
    const vw = () => window.innerWidth;
    const vh = () => window.innerHeight;
    let pos = { x: vw() - 200, y: vh() - H - 24 };
    let target = { ...pos };
    let mouse = null;
    let face = 1;
    let hovered = false;
    let hoverStart = 0;
    let stepping = false;
    let raf;

    const onMove = (e) => { mouse = { x: e.clientX, y: e.clientY }; };
    const onLeave = () => { mouse = null; };
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    const tick = (t) => {
      if (mouse) {
        const inside =
          mouse.x >= pos.x - 4 && mouse.x <= pos.x + W + 4 &&
          mouse.y >= pos.y - 4 && mouse.y <= pos.y + H + 4;

        if (inside !== hovered) { hovered = inside; setTalking(inside); }

        if (inside && !stepping) {
          // cursor is on him: stop and talk, then politely step aside
          if (!hoverStart) hoverStart = t;
          if (t - hoverStart > 1600) {
            stepping = true;
            const side = mouse.x < vw() / 2 ? 1 : -1;
            target = { x: side > 0 ? mouse.x + 110 : mouse.x - 110 - W, y: pos.y };
          }
        } else if (!inside) {
          hoverStart = 0;
          stepping = false;
          target = { x: mouse.x + 34, y: mouse.y - H * 0.45 }; // follow, standing beside the cursor
        }
      }

      const frozen = hovered && !stepping;
      let speed = 0;
      if (!frozen) {
        const dx = target.x - pos.x;
        const dy = target.y - pos.y;
        pos.x += dx * 0.09;
        pos.y += dy * 0.09;
        speed = Math.hypot(dx, dy) * 0.09;
        if (Math.abs(dx) > 6) face = dx > 0 ? 1 : -1;
      }

      pos.x = Math.min(Math.max(pos.x, 4), vw() - W - 4);
      pos.y = Math.min(Math.max(pos.y, 84), vh() - H - 4);

      // keep the speech bubble inside the screen
      const bubbleHalf = 100;
      const cx = pos.x + W / 2;
      let shift = 0;
      if (cx - bubbleHalf < 8) shift = 8 - (cx - bubbleHalf);
      else if (cx + bubbleHalf > vw() - 8) shift = vw() - 8 - (cx + bubbleHalf);

      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      el.style.setProperty('--shift', `${shift}px`);
      el.dataset.face = String(face);
      el.classList.toggle('walking', (speed > 0.8 && !frozen) || scrolling);

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(scrollTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [fine]);

  // touch: tap him to hear the line
  const onTap = () => {
    if (fine) return;
    setTalking(true);
    setTimeout(() => setTalking(false), 2400);
  };

  return (
    <div ref={root} className={`mc${fine ? '' : ' touch'}${talking ? ' talking' : ''}`} data-face="1" onClick={onTap}>
      <div className="mc-bubble" role="status" aria-live="polite">
        Sorry sir, I will not disturb you 🙏
      </div>

      <div className="mc-flip">
        <svg className="mc-svg" viewBox="0 0 110 220" role="img" aria-label="Cartoon boy in a Real Madrid style white jersey holding a certificate">
          <ellipse className="mc-shadow" cx="55" cy="212" rx="32" ry="5" />

          <g className="mc-body">
            {/* legs */}
            <g className="mc-leg l">
              <path className="pants" d="M40 126 L38 196 H58 L58 126Z" />
              <path className="shoe" d="M34 196 H60 q5 9 -4 11 H33 q-4 -7 1 -11Z" />
            </g>
            <g className="mc-leg r">
              <path className="pants" d="M52 126 L54 196 H74 L68 126Z" />
              <path className="shoe" d="M50 196 H76 q5 9 -4 11 H49 q-4 -7 1 -11Z" />
            </g>

            {/* jersey: white, navy collar, gold cuffs, round badge */}
            <path className="jersey" d="M32 76 C32 68 42 64 55 64 C68 64 78 68 78 76 L80 130 H30Z" />
            <path className="jersey" d="M33 76 L15 94 L26 105 L36 93Z" />
            <path className="jersey" d="M77 76 L95 94 L84 105 L74 93Z" />
            <path className="cuff" d="M16 96 L25 104 M94 96 L85 104" />
            <path className="collar" d="M44 65 L55 79 L66 65" />
            <path className="stripe" d="M30 124 H80" />
            <circle className="badge" cx="67" cy="82" r="5" />

            {/* neck + head */}
            <rect className="skin" x="49" y="58" width="12" height="10" />
            <circle className="skin" cx="55" cy="40" r="22" />
            <path className="hair" d="M31 52 C23 20 50 9 68 13 C85 18 85 44 80 58 L76 58 C77 40 70 31 56 30 C42 32 36 40 34 58Z" />
            <circle className="eye" cx="46" cy="42" r="2.4" />
            <circle className="eye" cx="64" cy="42" r="2.4" />
            <circle className="cheek" cx="40" cy="50" r="3.5" />
            <circle className="cheek" cx="70" cy="50" r="3.5" />
            <path className="mouth" d="M44 49 Q55 63 66 49Z" />

            {/* arms holding the certificate */}
            <path className="arm-ink" d="M20 100 C18 116 28 124 40 118" />
            <path className="arm-skin" d="M20 100 C18 116 28 124 40 118" />
            <path className="arm-ink" d="M90 100 C92 116 82 124 70 118" />
            <path className="arm-skin" d="M90 100 C92 116 82 124 70 118" />
            <rect className="paper" x="36" y="97" width="38" height="29" rx="2" />
            <path className="ln" d="M42 105 H68 M42 111 H62" />
            <circle className="stamp" cx="66" cy="118" r="3.2" />
            <circle className="skin" cx="40" cy="118" r="5" />
            <circle className="skin" cx="70" cy="118" r="5" />
          </g>
        </svg>
      </div>
    </div>
  );
}
