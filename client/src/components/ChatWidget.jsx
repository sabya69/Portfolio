import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

/*
  Static "Talk with me" chat.
  No backend: replies are canned and picked by simple keyword matching.
  Swap `getReply` for a real API call later.
*/

const QUICK = ['Show me your projects', 'What are your skills?', 'Are you open to work?', 'How can I contact you?'];

const getReply = (text, profile) => {
  const q = text.toLowerCase();
  if (/(project|work|built|portfolio)/.test(q))
    return { text: "I've built a multi-threaded site crawler for MeitY, a YOLOv8 drone detector on Raspberry Pi, an eye-tracking keyboard, a proctoring system for online exams, and a few full-stack apps. Have a look in the Projects section.", link: { label: 'Open projects', href: '#projects' } };
  if (/(skill|tech|stack|tools|language)/.test(q))
    return { text: 'Mostly Python, JavaScript, React, Node/Express, MongoDB and OpenCV, plus Linux and embedded tooling. Spin the globe in the Tools section to explore.', link: { label: 'See tools', href: '#skills' } };
  if (/(hire|job|open|intern|available|opportunit)/.test(q))
    return { text: "Yes, I'm open to internships and full-time roles in full-stack and AI/ML. Send me a message and I'll reply soon.", link: { label: 'Contact me', href: '#contact' } };
  if (/(contact|email|mail|phone|reach|linkedin)/.test(q))
    return { text: `You can email me at ${profile?.email || 'sabyasachidasbiswas@gmail.com'} or use the contact form.`, link: { label: 'Go to contact', href: '#contact' } };
  if (/(resume|cv)/.test(q))
    return { text: 'My resume is available to view and download in the Resume section.', link: { label: 'Open resume', href: '#resume' } };
  if (/(hi|hello|hey|yo)\b/.test(q))
    return { text: "Hey! Nice to meet you. Ask me about my projects, skills, or how to get in touch." };
  return { text: "This chat is a demo for now, so I can't answer that live. Please use the contact form and I'll get back to you personally.", link: { label: 'Contact form', href: '#contact' } };
};

export default function ChatWidget({ profile }) {
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { from: 'me', text: "Hi, I'm Sabyasachi 👋 Thanks for stopping by. What would you like to know?" }
  ]);
  const endRef = useRef(null);
  const timer = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }); }, [messages, typing, open]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const send = (raw) => {
    const text = raw.trim();
    if (!text || typing) return;
    setMessages((m) => [...m, { from: 'you', text }]);
    setInput('');
    setTyping(true);
    timer.current = setTimeout(() => {
      setMessages((m) => [...m, { from: 'me', ...getReply(text, profile) }]);
      setTyping(false);
    }, 700 + Math.random() * 500);
  };

  return (
    <>
      <style>{`
        @keyframes chatPop { from { opacity: 0; transform: translateY(14px) scale(.96); } to { opacity: 1; transform: none; } }
        @keyframes chatDot { 0%, 80%, 100% { opacity: .25; transform: translateY(0); } 40% { opacity: 1; transform: translateY(-3px); } }
        @keyframes chatPulse { 0% { box-shadow: 0 0 0 0 rgba(82,113,255,.45); } 100% { box-shadow: 0 0 0 16px rgba(82,113,255,0); } }
        .chat-msg a { color: inherit; }
        @media (max-width: 480px) { .chat-panel { right: 12px !important; left: 12px !important; width: auto !important; bottom: 88px !important; } }
      `}</style>

      {open && (
        <div
          className="chat-panel"
          role="dialog"
          aria-label="Chat with Sabyasachi"
          style={{
            position: 'fixed', right: 24, bottom: 96, width: 360, maxHeight: 'min(560px, calc(100vh - 130px))',
            display: 'flex', flexDirection: 'column', background: '#fff', borderRadius: 20, overflow: 'hidden',
            border: '1px solid #e2eaf4', boxShadow: '0 24px 60px rgba(24,33,53,.22)', zIndex: 1000,
            animation: 'chatPop .22s ease-out'
          }}
        >
          <div style={{ background: 'linear-gradient(135deg,#5271ff,#8b5cf6)', color: '#fff', padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ position: 'relative' }}>
              <img src="/assets/ssdb.png" alt="" style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover', border: '2px solid rgba(255,255,255,.6)' }} />
              <span style={{ position: 'absolute', right: 0, bottom: 0, width: 10, height: 10, borderRadius: '50%', background: '#22c55e', border: '2px solid #fff' }} />
            </div>
            <div style={{ flex: 1, lineHeight: 1.25 }}>
              <div style={{ fontWeight: 800, fontSize: '1rem' }}>Talk with me</div>
              <div style={{ fontSize: '.78rem', opacity: .9 }}>Sabyasachi · usually replies instantly</div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat" style={{ background: 'rgba(255,255,255,.18)', border: 0, color: '#fff', width: 30, height: 30, borderRadius: 8, cursor: 'pointer', display: 'grid', placeItems: 'center' }}>
              <X size={16} />
            </button>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: 16, background: '#f6f8fd', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {messages.map((m, i) => (
              <div key={i} className="chat-msg" style={{ alignSelf: m.from === 'you' ? 'flex-end' : 'flex-start', maxWidth: '82%' }}>
                <div style={{
                  background: m.from === 'you' ? '#5271ff' : '#fff', color: m.from === 'you' ? '#fff' : '#182135',
                  border: m.from === 'you' ? 'none' : '1px solid #e2eaf4', padding: '10px 14px', fontSize: '.92rem', lineHeight: 1.5,
                  borderRadius: m.from === 'you' ? '16px 16px 4px 16px' : '16px 16px 16px 4px'
                }}>
                  {m.text}
                  {m.link && (
                    <div style={{ marginTop: 8 }}>
                      <a href={m.link.href} onClick={() => setOpen(false)} style={{ color: '#5271ff', fontWeight: 700, textDecoration: 'none', fontSize: '.85rem' }}>
                        {m.link.label} →
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {typing && (
              <div style={{ alignSelf: 'flex-start', background: '#fff', border: '1px solid #e2eaf4', borderRadius: '16px 16px 16px 4px', padding: '12px 14px', display: 'flex', gap: 4 }}>
                {[0, 1, 2].map((d) => (
                  <span key={d} style={{ width: 6, height: 6, borderRadius: '50%', background: '#8a99ad', animation: `chatDot 1.1s ${d * 0.15}s infinite` }} />
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div style={{ padding: '8px 12px 0', background: '#fff', display: 'flex', gap: 6, flexWrap: 'wrap', borderTop: '1px solid #eef2f9' }}>
            {QUICK.map((q) => (
              <button key={q} onClick={() => send(q)} disabled={typing} style={{ background: '#eef2ff', color: '#5271ff', border: '1px solid rgba(82,113,255,.25)', borderRadius: 999, padding: '5px 11px', fontSize: '.76rem', fontWeight: 700, cursor: typing ? 'default' : 'pointer', opacity: typing ? .6 : 1 }}>
                {q}
              </button>
            ))}
          </div>

          <div style={{ padding: 12, background: '#fff', display: 'flex', gap: 8 }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') send(input); }}
              placeholder="Type a message…"
              style={{ flex: 1, border: '1px solid #e2eaf4', borderRadius: 12, padding: '10px 14px', fontSize: '.92rem', outline: 'none', fontFamily: 'inherit' }}
            />
            <button onClick={() => send(input)} aria-label="Send" style={{ background: '#5271ff', color: '#fff', border: 0, borderRadius: 12, width: 42, cursor: 'pointer', display: 'grid', placeItems: 'center' }}>
              <Send size={17} />
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close chat' : 'Talk with me'}
        style={{
          position: 'fixed', right: 24, bottom: 24, height: 56, minWidth: 56, padding: open ? 0 : '0 20px 0 16px', borderRadius: 28,
          background: 'linear-gradient(135deg,#5271ff,#8b5cf6)', color: '#fff', border: 0, cursor: 'pointer', zIndex: 1000,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontWeight: 800, fontSize: '.95rem', fontFamily: 'inherit',
          boxShadow: '0 12px 30px rgba(82,113,255,.45)', animation: open ? 'none' : 'chatPulse 2.2s infinite'
        }}
      >
        {open ? <X size={22} /> : (<><MessageCircle size={22} /> Talk with me</>)}
      </button>
    </>
  );
}
