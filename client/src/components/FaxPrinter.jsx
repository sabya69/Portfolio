import React, { useCallback, useEffect, useRef, useState } from 'react';
import './FaxPrinter.css';

const HEAD_MS = 3200; // time to print the first screenful (the part people watch)
const TAIL_MS = 1400; // time for the rest of the page
const HEAD_PX = 620;
const LINE_PX = 14;   // the paper advances one "line" at a time, like a real fax

export default function FaxPrinter({ children }) {
  const [status, setStatus] = useState('ready'); // ready | printing | done
  const root = useRef(null);
  const machine = useRef(null);
  const paper = useRef(null);
  const percent = useRef(null);
  const raf = useRef(0);

  const setPrinted = (px) => paper.current.style.setProperty('--printed', `${px}px`);

  const finish = useCallback(() => {
    cancelAnimationFrame(raf.current);
    setStatus('done');
  }, []);

  const print = useCallback(() => {
    cancelAnimationFrame(raf.current);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { finish(); return; }
    setPrinted(0);
    setStatus('printing');
    let start;
    const tick = (now) => {
      start ??= now;
      const t = now - start;
      const total = paper.current.offsetHeight;
      const head = Math.min(HEAD_PX, total);
      const px = t < HEAD_MS
        ? (t / HEAD_MS) * head
        : head + Math.min(1, (t - HEAD_MS) / TAIL_MS) * (total - head);
      if (px >= total) { finish(); return; }
      setPrinted(Math.floor(px / LINE_PX) * LINE_PX);
      if (percent.current) percent.current.textContent = `${Math.round((px / total) * 100)}%`;
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }, [finish]);

  // Start printing the first time the machine is fully on screen.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) { finish(); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { io.disconnect(); print(); }
    }, { threshold: 0.9 });
    io.observe(machine.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf.current); };
  }, [print, finish]);

  return (
    <div className={`fax is-${status}`} ref={root}>
      <div className="fax-machine" ref={machine}>
        <div className="fax-handset" aria-hidden="true" />
        <div className="fax-body">
          <div className="fax-lcd" role="status">
            {status === 'ready' && <span>FAX READY</span>}
            {status === 'printing' && <><span>RECEIVING RESUME</span><span ref={percent} aria-hidden="true">0%</span></>}
            {status === 'done' && <><span>RECEIVED</span><span>OK ✓</span></>}
          </div>
          <div className="fax-keys" aria-hidden="true">
            {'123456789*0#'.split('').map((k) => <i key={k}>{k}</i>)}
          </div>
          <div className="fax-controls">
            <span className="fax-led" aria-hidden="true" />
            <button type="button" className="fax-btn" onClick={status === 'printing' ? finish : print}>
              {status === 'printing' ? 'Skip' : 'Print again'}
            </button>
          </div>
        </div>
        <div className="fax-slot" aria-hidden="true" />
      </div>

      {/* tabbing into a link on a half-printed page finishes the print */}
      <div className="fax-paper" ref={paper} onFocus={finish}>
        {children}
        <div className="fax-head" aria-hidden="true" />
      </div>
    </div>
  );
}
