import React, { useEffect, useRef, useState } from 'react';
import './PressConference.css';

// Edit this list to change what the reporters ask.
// The first value is the side the question comes from: 'l' or 'r'.
const QA = [
  ['r', 'AI News', 'What are you working on right now?', 'I’m an ML intern at Smart Eye, working on computer vision models for PathPal, which helps visually impaired people move around and read.'],
  ['l', 'Edge Weekly', 'What did you build at IIT Guwahati?', 'A real-time drone detection system with YOLOv8, quantized to run on a Raspberry Pi.'],
  ['r', 'GovTech Desk', 'And your work at MeitY?', 'A multi-threaded web crawler in Python and Flask that maps site hierarchies and stores crawl data in MongoDB.'],
  ['l', 'Access Today', 'Can someone really use a computer with only their eyes?', 'Yes. My eye tracker uses MediaPipe and OpenCV: your gaze moves the cursor and a blink clicks.'],
  ['r', 'Web Times', 'Do you do full-stack work too?', 'I do. I’ve built a real-time chat app, a work management system and the CoRE Lab website at IIT Guwahati.'],
  ['l', 'Campus Press', 'How do you stop cheating in online exams?', 'My proctoring system checks faces, gaze and unusual activity with YOLOv8 and OpenCV, on a React and Node.js app.'],
];

// Frames of live.mp4 (24 fps, 72 frames) where he faces each side
const POSE = { l: [0, 7], r: [33, 42] };
const FRAMES = 72;

export default function PressConference() {
  const root = useRef(null);
  const video = useRef(null);
  const live = useRef(null);
  const [seated, setSeated] = useState(false);
  const [i, setI] = useState(0);
  const [tick, setTick] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let started = false;
    const io = new IntersectionObserver(([e]) => {
      const on = e.intersectionRatio >= 0.35;
      // Hide the cursor mascot so there is only one of him on screen
      document.body.classList.toggle('press-on', on);
      setVisible(on);
      if (on && !started) {
        started = true;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setSeated(true);
        else video.current.play().catch(() => setSeated(true));
      }
    }, { threshold: [0, 0.35] });
    io.observe(root.current);
    return () => { io.disconnect(); document.body.classList.remove('press-on'); };
  }, []);

  // One clock drives the talk: question types, he thinks, answer types, next question
  const [side, outlet, question, answer] = QA[i];
  const answerAt = question.length + 35;
  useEffect(() => {
    if (!seated || !visible) return;
    const t = setInterval(() => setTick((n) => n + 1), 30);
    return () => clearInterval(t);
  }, [seated, visible]);
  useEffect(() => {
    if (tick > answerAt + answer.length + 130) {
      setTick(0);
      setI((n) => (n + 1) % QA.length);
    }
  }, [tick, answerAt, answer]);

  // Turn his head to whoever is asking. Playing forward goes left -> front -> right
  // and right -> front -> left, so each turn uses real frames. Once there, sway gently.
  useEffect(() => {
    if (!seated || !visible || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const v = live.current;
    const [from, to] = POSE[side];
    let frame = Math.floor(v.currentTime * 24) % FRAMES;
    let step = 1;
    const t = setInterval(() => {
      if (v.seeking) return;
      const inPose = frame >= from && frame <= to;
      if (!inPose) step = 1;
      else if (frame === to) step = -1;
      else if (frame === from) step = 1;
      // Full speed while turning, half speed while holding the pose
      if (inPose && (performance.now() / 83 | 0) % 2) return;
      frame = (frame + step + FRAMES) % FRAMES;
      v.currentTime = (frame + 0.5) / 24;
    }, 1000 / 24);
    return () => clearInterval(t);
  }, [seated, visible, side]);

  // Clock for the LIVE badge
  const [secs, setSecs] = useState(0);
  useEffect(() => {
    if (!seated || !visible) return;
    const t = setInterval(() => setSecs((n) => n + 1), 1000);
    return () => clearInterval(t);
  }, [seated, visible]);
  const clock = [secs / 3600, (secs / 60) % 60, secs % 60]
    .map((n) => String(Math.floor(n)).padStart(2, '0')).join(':');

  // The untyped rest stays invisible so the bubble does not resize while typing
  const typed = (text, n) => (
    <>{text.slice(0, n)}<span style={{ visibility: 'hidden' }}>{text.slice(n)}</span></>
  );

  // The scene fills the screen below the header, so measure the header
  useEffect(() => {
    const fit = () => root.current.style.setProperty(
      '--header', (document.querySelector('header')?.offsetHeight || 0) + 'px');
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  return (
    <section ref={root} className="press" aria-label="Press conference">
      <div className="press-stage">
        {/* The loop sits underneath, so the swap after the walk-in has no flash */}
        <video ref={live} src="/assets/press/live.mp4" poster="/assets/press/seated.jpg"
          muted playsInline preload="auto" aria-label="Sabyasachi seated at a press conference" />
        {!seated && (
          <video ref={video} className="press-walk" src="/assets/press/press.mp4" muted playsInline preload="auto"
            onEnded={() => setSeated(true)} onError={() => setSeated(true)} />
        )}
        {seated && (
          <div className="press-live" aria-hidden="true">
            <i />LIVE - PRESS CONFERENCE<time>{clock}</time>
          </div>
        )}
        <div className="press-talk">
          {seated && <p key={'q' + i} className={`press-q from-${side}`}><b>{outlet}</b>{typed(question, tick)}</p>}
          {seated && tick >= answerAt && <p key={'a' + i} className={`press-a from-${side}`}><b>Sabyasachi</b>{typed(answer, tick - answerAt)}</p>}
        </div>
      </div>
    </section>
  );
}
