import React from 'react';
import './Doodle.css';

// Curved hand-drawn arrows. "r" points right, "l" points left (towards the content).
const ARROWS = {
  r: ['M6 8 C 8 34, 30 44, 58 36', 'M47 29 L60 36 L49 46'],
  l: ['M58 8 C 56 34, 34 44, 6 36', 'M17 29 L4 36 L15 46'],
};

// Small line drawings in the same pen style.
const ICONS = {
  spark: 'M20 4 Q22 18 36 20 Q22 22 20 36 Q18 22 4 20 Q18 18 20 4Z M34 3v8 M30 7h8',
  gear: 'M20 13a7 7 0 1 0 0 14a7 7 0 1 0 0-14 M20 4v7 M20 29v7 M4 20h7 M29 20h7 M9 9l5 5 M26 26l5 5 M31 9l-5 5 M14 26l-5 5',
  drone: 'M15 17h10v8H15z M15 18L8 12 M25 18l7-6 M2 11h12 M26 11h12 M16 25l-4 7 M24 25l4 7',
  eye: 'M3 20 Q20 2 37 20 Q20 38 3 20Z M20 14a6 6 0 1 0 0 12a6 6 0 1 0 0-12',
  web: 'M20 4a16 16 0 1 0 0 32a16 16 0 1 0 0-32 M4 20h32 M20 4c-12 9-12 23 0 32 M20 4c12 9 12 23 0 32',
  chat: 'M4 7h32v20H18l-9 8v-8H4z M12 17h2 M19 17h2 M26 17h2',
  db: 'M7 9c0-7 26-7 26 0s-26 7-26 0v22c0 7 26 7 26 0V9 M7 20c0 7 26 7 26 0',
  code: 'M13 10L3 20l10 10 M27 10l10 10-10 10 M23 6l-6 28',
};

export function Icon({ name, className = '', style }) {
  return (
    <svg className={`dd-icon ${className}`} style={style} viewBox="0 0 40 40" aria-hidden="true">
      <path d={ICONS[name] || ICONS.spark} />
    </svg>
  );
}

/* A handwritten note with an arrow. side = which margin it sits in. */
export function Note({ side = 'left', top = 0, children }) {
  return (
    <div className={`dd-note dd-${side}`} style={{ top }}>
      <p>{children}</p>
      <svg viewBox="0 0 64 50" aria-hidden="true">
        {ARROWS[side === 'left' ? 'r' : 'l'].map((d) => <path key={d} d={d} pathLength="1" />)}
      </svg>
    </div>
  );
}
