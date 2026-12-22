import React, { useEffect, useRef, useState } from 'react';
import './PressConference.css';

// Edit this list to change what the reporters ask.
const QA = [
  ['AI News', 'What are you working on right now?', 'I’m an ML intern at Smart Eye, working on computer vision models for PathPal, which helps visually impaired people move around and read.'],
  ['Edge Weekly', 'What did you build at IIT Guwahati?', 'A real-time drone detection system with YOLOv8, quantized to run on a Raspberry Pi.'],
  ['GovTech Desk', 'And your work at MeitY?', 'A multi-threaded web crawler in Python and Flask that maps site hierarchies and stores crawl data in MongoDB.'],
  ['Access Today', 'Can someone really use a computer with only their eyes?', 'Yes. My eye tracker uses MediaPipe and OpenCV: your gaze moves the cursor and a blink clicks.'],
  ['Web Times', 'Do you do full-stack work too?', 'I do. I’ve built a real-time chat app, a work management system and the CoRE Lab website at IIT Guwahati.'],
  ['Campus Press', 'How do you stop cheating in online exams?', 'My proctoring system checks faces, gaze and unusual activity with YOLOv8 and OpenCV, on a React and Node.js app.'],
];

export default function PressConference() {
  const root = useRef(null);
  const video = useRef(null);
  const [seated, setSeated] = useState(false);
  const [i, setI] = useState(0);
  const [answered, setAnswered] = useState(false);

  useEffect(() => {
    let started = false;
    const io = new IntersectionObserver(([e]) => {
      const on = e.intersectionRatio >= 0.35;
      // Hide the cursor mascot so there is only one of him on screen
      document.body.classList.toggle('press-on', on);
      if (on && !started) {
        started = true;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setSeated(true);
        else video.current.play().catch(() => setSeated(true));
      }
    }, { threshold: [0, 0.35] });
    io.observe(root.current);
    return () => { io.disconnect(); document.body.classList.remove('press-on'); };
  }, []);

  // The answer follows the question after a short pause
  useEffect(() => {
    if (!seated) return;
    setAnswered(false);
    const t = setTimeout(() => setAnswered(true), 1400);
    return () => clearTimeout(t);
  }, [seated, i]);

  const [outlet, question, answer] = QA[i];

  return (
    <section ref={root} className="press" aria-label="Press conference">
      <div className="press-stage">
        {seated ? (
          <img src="/assets/press/seated.jpg" alt="Sabyasachi seated at a press conference" />
        ) : (
          <video ref={video} src="/assets/press/press.mp4" muted playsInline preload="metadata"
            onEnded={() => setSeated(true)} onError={() => setSeated(true)} />
        )}
        <div className="press-talk" aria-live="polite">
          {seated && <p key={'q' + i} className="press-q"><b>{outlet}</b>{question}</p>}
          {seated && answered && <p key={'a' + i} className="press-a"><b>Sabyasachi</b>{answer}</p>}
        </div>
      </div>
      <div className="press-controls">
        <button className="btn-secondary" disabled={!seated} onClick={() => setI((i + 1) % QA.length)}>
          Next question ({i + 1} of {QA.length})
        </button>
      </div>
    </section>
  );
}
