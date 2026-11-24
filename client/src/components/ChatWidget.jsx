import React, { useState, useRef, useEffect, useCallback } from 'react';
import { MessageCircle, X, Send, Phone } from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Config                                                             */
/* ------------------------------------------------------------------ */
const CALL_SLOTS = ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00']; // IST
const TOPICS = ['Internship / Job', 'Project collaboration', 'Freelance work', 'Just a chat'];
const DAYS_SHOWN = 6;
const GREEN = '#16a34a';

const DEFAULT_CHIPS = ['📞 Book a call', 'Show me your projects', 'What are your skills?', 'Are you open to work?'];

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */
const istNow = () => new Date(Date.now() + 5.5 * 3600 * 1000);   // use getUTC* to read IST wall-clock
const toISO = (d) => d.toISOString().slice(0, 10);
const fmtTime = (t) => {
  const [h, m] = t.split(':').map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
};
const fmtDate = (iso) => {
  const d = new Date(iso + 'T00:00:00Z');
  return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
};
const fmtDateLong = (iso) => {
  const d = new Date(iso + 'T00:00:00Z');
  return d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
};

const upcomingDates = () => {
  const now = istNow();
  const nowMin = now.getUTCHours() * 60 + now.getUTCMinutes();
  const lastSlot = CALL_SLOTS[CALL_SLOTS.length - 1].split(':').map(Number);
  const startOffset = lastSlot[0] * 60 + lastSlot[1] < nowMin + 30 ? 1 : 0;
  return Array.from({ length: DAYS_SHOWN }, (_, i) => toISO(new Date(now.getTime() + (i + startOffset) * 86400000)));
};

const freeSlotsFor = (iso, booked) => {
  const now = istNow();
  const today = toISO(now);
  const nowMin = now.getUTCHours() * 60 + now.getUTCMinutes();
  return CALL_SLOTS.filter((t) => {
    if (booked.includes(t)) return false;
    if (iso === today) {
      const [h, m] = t.split(':').map(Number);
      if (h * 60 + m < nowMin + 30) return false;
    }
    return true;
  });
};

const waDigits = (profile) => ((profile?.phone || '+91 6009671358').replace(/\D/g, '')) || '916009671358';

const waLink = (profile, b) => {
  const text =
    `Hi Sabyasachi! 👋 I'd like to book a call.\n\n` +
    `Name: ${b.name}\nTopic: ${b.topic}\nDate: ${fmtDateLong(b.date)}\nTime: ${fmtTime(b.time)} IST\nMy WhatsApp: ${b.phone}`;
  return `https://wa.me/${waDigits(profile)}?text=${encodeURIComponent(text)}`;
};

/* ------------------------------------------------------------------ */
/*  Bot brain (rule based)                                             */
/* ------------------------------------------------------------------ */
const PROJECT_KEYS = {
  'proj-6': /crawl|meity|hierarch/,
  'proj-2': /drone|yolo|raspberry/,
  'proj-1': /eye|gaze|keyboard|mediapipe/,
  'proj-3': /chat app|real.?time|socket/,
  'proj-4': /work management|inventory|product management|task/,
  'proj-5': /core lab|lab website|iit guwahati website/,
  'proj-7': /proctor|quiz|exam/
};

function smartReply(text, ctx) {
  const q = text.toLowerCase();
  const { profile, projects = [], skillCategories = [], experience = [], education = [] } = ctx;
  const has = (re) => re.test(q);

  // specific project
  for (const p of projects) {
    const key = PROJECT_KEYS[p.id];
    if (key && key.test(q)) {
      return {
        text: `${p.title}: ${p.highlights[0]} Built with ${p.techStack.slice(0, 5).join(', ')}.`,
        links: [
          { label: 'See it in Projects', href: '#projects' },
          ...(p.live ? [{ label: 'Live demo', href: p.live, external: true }] : [])
        ]
      };
    }
  }

  if (has(/^(hi|hello|hey|yo|hii+|namaste|good (morning|afternoon|evening))\b/))
    return { text: "Hey! 👋 I'm Sabyasachi's assistant. I can tell you about his projects, skills and experience, or book a call with him." };

  if (has(/\b(project|built|build|portfolio|made)\b/)) {
    const names = projects.map((p) => p.title);
    return {
      text: `Sabyasachi has worked on ${names.length} projects, including ${names.slice(0, 4).join(', ')}${names.length > 4 ? ' and more' : ''}. Ask about any of them by name, e.g. "drone" or "proctoring".`,
      links: [{ label: 'Open projects', href: '#projects' }]
    };
  }

  if (has(/\b(skill|tech|stack|tools|language|know|python|react|node|java)\b/)) {
    const lines = skillCategories.slice(0, 4).map((c) => `${c.name}: ${c.skills.slice(0, 4).join(', ')}`);
    return { text: lines.join('\n') || 'Python, JavaScript, React, Node.js, MongoDB and OpenCV.', links: [{ label: 'Explore the tools globe', href: '#skills' }] };
  }

  if (has(/\b(experience|intern|internship|worked|iit|meity|research)\b/) && !has(/\b(open|hire|available|looking)\b/)) {
    const lines = experience.map((e) => `${e.role} at ${e.organization} (${e.period})`);
    return { text: lines.join('\n') || 'ML internship at Smart Eye (current), research internship at IIT Guwahati and summer internship at MeitY.', links: [{ label: 'View experience', href: '#experience' }] };
  }

  if (has(/\b(education|study|college|university|degree|b\.?tech|cgpa|sgpa)\b/) && education[0])
    return { text: `${education[0].degree} at ${education[0].institution} (${education[0].period}), ${education[0].grade}.`, links: [{ label: 'Resume section', href: '#resume' }] };

  if (has(/\b(open to work|hire|hiring|job|opportunit|available|looking for|freelance|collab)\b/))
    return { text: "Yes, Sabyasachi is open to internships, full-time roles and interesting collaborations in full-stack and AI/ML. The fastest way to talk is a quick call.", chips: ['📞 Book a call', 'How can I contact you?'] };

  if (has(/\b(resume|cv)\b/))
    return { text: 'The resume is in the Resume section where you can view and download it.', links: [{ label: 'Open resume', href: '#resume' }] };

  if (has(/\b(contact|email|mail|phone|number|reach|whatsapp|linkedin|github)\b/))
    return {
      text: `Email: ${profile?.email || 'sabyasachidasbiswas@gmail.com'}\nYou can also use the contact form, or book a call right here.`,
      links: [{ label: 'Contact section', href: '#contact' }, ...(profile?.linkedin ? [{ label: 'LinkedIn', href: profile.linkedin, external: true }] : []), ...(profile?.github ? [{ label: 'GitHub', href: profile.github, external: true }] : [])],
      chips: ['📞 Book a call']
    };

  if (has(/\b(where|location|based|city|live from|from)\b/))
    return { text: `Sabyasachi is based in ${profile?.location || 'Agartala, Tripura'}, India, and available in IST (UTC+5:30).` };

  if (has(/\b(who|about|yourself|introduce)\b/))
    return { text: profile?.summary || 'Final-year CS undergraduate working on full-stack development and AI/ML.' };

  if (has(/\b(thanks|thank you|thx|great|awesome|cool|nice)\b/))
    return { text: "You're welcome! Anything else I can help with?" };

  if (has(/\b(bye|goodbye|see you)\b/))
    return { text: 'Bye! Hope to talk soon. 👋' };

  return {
    text: "I'm a simple assistant, so I may miss that one. I can talk about projects, skills, experience, and I can book a call with Sabyasachi.",
    chips: ['📞 Book a call', 'Show me your projects', 'How can I contact you?']
  };
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */
export default function ChatWidget({ profile, projects, skillCategories, experience, education }) {
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const [chips, setChips] = useState(DEFAULT_CHIPS);
  const [flow, setFlow] = useState(null); // { step, data }
  const [messages, setMessages] = useState([
    { from: 'bot', text: "Hi, I'm Sabyasachi's assistant 👋 Ask me anything about his work, or book a call with him." }
  ]);
  const endRef = useRef(null);
  const timers = useRef([]);
  const inputRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }); }, [messages, typing, open]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => { if (open) setTimeout(() => inputRef.current?.focus(), 150); }, [open]);

  const botSay = useCallback((msg, delay = 650) => new Promise((resolve) => {
    setTyping(true);
    const t = setTimeout(() => {
      setMessages((m) => [...m, { from: 'bot', ...msg }]);
      setTyping(false);
      resolve();
    }, delay + Math.random() * 250);
    timers.current.push(t);
  }), []);

  const userSay = (text) => setMessages((m) => [...m, { from: 'user', text }]);

  /* ---------- booking flow ---------- */
  const startBooking = async () => {
    setFlow({ step: 'name', data: {} });
    setChips(['Cancel']);
    await botSay({ text: "Great, let's set up a call. 📞 What's your name?" });
  };

  const cancelBooking = async () => {
    setFlow(null);
    setChips(DEFAULT_CHIPS);
    await botSay({ text: 'No problem, booking cancelled. Anything else I can help with?' });
  };

  const showDates = async (data) => {
    setFlow({ step: 'date', data });
    setChips([...upcomingDates().map(fmtDate), 'Cancel']);
    await botSay({ text: `Thanks ${data.name.split(' ')[0]}! Which day works for you?` });
  };

  const loadSlots = async (iso) => {
    let booked = [];
    try {
      const r = await fetch(`/api/book-call/slots?date=${iso}`);
      if (r.ok) booked = (await r.json()).booked || [];
    } catch (_) { /* offline: show all slots */ }
    return freeSlotsFor(iso, booked);
  };

  const submitBooking = async (data) => {
    setFlow({ step: 'sending', data });
    setChips([]);
    let saved = false;
    let errorMsg = '';
    try {
      const r = await fetch('/api/book-call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.status === 'success') saved = true;
      else errorMsg = j.message || '';
      if (r.status === 409) {
        // slot taken: let the user choose another time
        const free = await loadSlots(data.date);
        setFlow({ step: 'time', data: { ...data, time: undefined } });
        setChips([...free.map(fmtTime), 'Cancel']);
        await botSay({ text: `${errorMsg} Here are the times still free on ${fmtDate(data.date)}:` });
        return;
      }
      if (r.status === 400 || r.status === 429) {
        setFlow(null);
        setChips(DEFAULT_CHIPS);
        await botSay({ text: errorMsg || 'Something went wrong with that booking.' });
        return;
      }
    } catch (_) { /* network error: fall through to WhatsApp handoff */ }

    setFlow({ step: 'done', data });
    setChips(DEFAULT_CHIPS);
    await botSay({
      text: saved
        ? `You're booked! ✅\n\n📅 ${fmtDateLong(data.date)}\n🕒 ${fmtTime(data.time)} IST\n\nYour request has been sent. To lock it in, tap the button below to message me on WhatsApp with these details. I'll confirm there.`
        : `I couldn't reach the server, but you can still book: tap the button below to send these details straight to my WhatsApp.\n\n📅 ${fmtDateLong(data.date)}\n🕒 ${fmtTime(data.time)} IST`,
      action: { label: 'Send details on WhatsApp', href: waLink(profile, data), icon: 'wa' }
    }, 900);
  };

  const handleFlow = async (text) => {
    const { step, data } = flow;
    const t = text.trim();
    if (/^cancel$/i.test(t)) return cancelBooking();

    if (step === 'name') {
      if (t.length < 2 || t.length > 60) return botSay({ text: 'Please enter your name (2 to 60 characters).' });
      setFlow({ step: 'phone', data: { ...data, name: t } });
      return botSay({ text: `Nice to meet you, ${t.split(' ')[0]}. What's your WhatsApp number (with country code, e.g. +91 98765 43210)? I'll message you there to confirm.` });
    }

    if (step === 'phone') {
      const digits = t.replace(/\D/g, '');
      if (digits.length < 8 || digits.length > 15) return botSay({ text: "That doesn't look like a valid number. Please include the country code, e.g. +91 98765 43210." });
      const phone = t.startsWith('+') ? `+${digits}` : digits.length === 10 ? `+91${digits}` : `+${digits}`;
      setFlow({ step: 'topic', data: { ...data, phone } });
      setChips([...TOPICS, 'Cancel']);
      return botSay({ text: 'What would you like to talk about?' });
    }

    if (step === 'topic') {
      const topic = TOPICS.find((x) => x.toLowerCase() === t.toLowerCase()) || t.slice(0, 80);
      return showDates({ ...data, topic });
    }

    if (step === 'date') {
      const iso = upcomingDates().find((d) => fmtDate(d).toLowerCase() === t.toLowerCase());
      if (!iso) return botSay({ text: 'Please pick one of the suggested days below.' });
      const free = await loadSlots(iso);
      if (free.length === 0) return botSay({ text: `All slots are taken on ${fmtDate(iso)}. Please pick another day.` });
      setFlow({ step: 'time', data: { ...data, date: iso } });
      setChips([...free.map(fmtTime), 'Cancel']);
      return botSay({ text: `Here are the free times on ${fmtDate(iso)} (IST):` });
    }

    if (step === 'time') {
      const slot = CALL_SLOTS.find((s) => fmtTime(s).toLowerCase() === t.toLowerCase() || s === t);
      if (!slot) return botSay({ text: 'Please pick one of the suggested times.' });
      const next = { ...data, time: slot };
      setFlow({ step: 'confirm', data: next });
      setChips(['✅ Confirm booking', 'Cancel']);
      return botSay({
        text: `Please confirm:\n\n👤 ${next.name}\n📱 ${next.phone}\n💬 ${next.topic}\n📅 ${fmtDateLong(next.date)}\n🕒 ${fmtTime(next.time)} IST`
      });
    }

    if (step === 'confirm') {
      if (/confirm|yes|ok|book/i.test(t)) return submitBooking(data);
      return botSay({ text: 'Tap "Confirm booking" to finish, or "Cancel" to stop.' });
    }
    return undefined;
  };

  /* ---------- message entry ---------- */
  const send = async (raw) => {
    const text = raw.trim();
    if (!text || typing || flow?.step === 'sending') return;
    userSay(text);
    setInput('');

    if (flow && !['done'].includes(flow.step)) return handleFlow(text);

    if (/^(📞\s*)?(book|schedule|arrange|set up|setup)?.*\b(call|meeting|meet|appointment|talk to you|speak)\b/i.test(text) || /book a call/i.test(text)) {
      return startBooking();
    }

    const reply = smartReply(text, { profile, projects, skillCategories, experience, education });
    setChips(reply.chips || DEFAULT_CHIPS);
    return botSay({ text: reply.text, links: reply.links });
  };

  const placeholder = {
    name: 'Your name…',
    phone: 'WhatsApp number, e.g. +91 98765 43210',
    topic: 'Or type your own topic…'
  }[flow?.step] || 'Type a message…';
  const inputLocked = flow && ['date', 'time', 'confirm', 'sending'].includes(flow.step);

  /* ---------- render ---------- */
  const bubble = (m, i) => {
    const mine = m.from === 'user';
    return (
      <div key={i} style={{ alignSelf: mine ? 'flex-end' : 'flex-start', maxWidth: '86%' }}>
        <div style={{
          background: mine ? 'var(--primary)' : '#fff', color: mine ? '#fff' : 'var(--text-heading)',
          border: mine ? 'none' : '1px solid #e2eaf4', padding: '10px 14px', fontSize: '.92rem', lineHeight: 1.55, whiteSpace: 'pre-line',
          borderRadius: mine ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
          boxShadow: mine ? '0 6px 14px rgba(82,113,255,.25)' : '0 2px 6px rgba(24,33,53,.04)'
        }}>
          {m.text}
          {m.links && (
            <div style={{ marginTop: 8, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {m.links.map((l) => (
                <a key={l.label} href={l.href} {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : { onClick: () => setOpen(false) })}
                  style={{ color: 'var(--primary)', fontWeight: 700, textDecoration: 'none', fontSize: '.85rem' }}>
                  {l.label} →
                </a>
              ))}
            </div>
          )}
        </div>
        {m.action && (
          <a href={m.action.href} target="_blank" rel="noopener noreferrer" style={{
            marginTop: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, background: GREEN, color: '#fff',
            padding: '11px 16px', borderRadius: 12, fontWeight: 800, fontSize: '.9rem', textDecoration: 'none', boxShadow: '0 8px 18px rgba(22,163,74,.35)'
          }}>
            <Phone size={18} />
            {m.action.label}
          </a>
        )}
      </div>
    );
  };

  return (
    <>
      <style>{`
        @keyframes chatPop { from { opacity: 0; transform: translateY(14px) scale(.96); } to { opacity: 1; transform: none; } }
        @keyframes chatDot { 0%, 80%, 100% { opacity: .25; transform: translateY(0); } 40% { opacity: 1; transform: translateY(-3px); } }
        @keyframes chatPulse { 0% { box-shadow: 0 12px 30px rgba(82,113,255,.4), 0 0 0 0 rgba(82,113,255,.45); } 100% { box-shadow: 0 12px 30px rgba(82,113,255,.4), 0 0 0 16px rgba(82,113,255,0); } }
        .chat-chip { background: var(--primary-light); color: var(--primary); border: 1px solid rgba(82,113,255,.25); border-radius: 999px; padding: 6px 12px; font-size: .78rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: all .18s; }
        .chat-chip:hover:not(:disabled) { background: var(--primary); color: #fff; }
        .chat-chip:disabled { opacity: .55; cursor: default; }
        @media (max-width: 480px) { .chat-panel { right: 12px !important; left: 12px !important; width: auto !important; bottom: 88px !important; } }
      `}</style>

      {open && (
        <div className="chat-panel" role="dialog" aria-label="Chat with Sabyasachi's assistant" style={{
          position: 'fixed', right: 24, bottom: 96, width: 380, height: 'min(600px, calc(100vh - 120px))',
          display: 'flex', flexDirection: 'column', background: '#fff', borderRadius: 20, overflow: 'hidden',
          border: '1px solid #e2eaf4', boxShadow: '0 24px 60px rgba(24,33,53,.22)', zIndex: 1000, animation: 'chatPop .22s ease-out'
        }}>
          <div style={{ background: 'linear-gradient(135deg, var(--primary), #6f8bff)', color: '#fff', padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ position: 'relative' }}>
              <img src="/assets/ssdb.png" alt="" style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover', border: '2px solid rgba(255,255,255,.6)' }} />
              <span style={{ position: 'absolute', right: 0, bottom: 0, width: 10, height: 10, borderRadius: '50%', background: '#22c55e', border: '2px solid #fff' }} />
            </div>
            <div style={{ flex: 1, lineHeight: 1.25 }}>
              <div style={{ fontWeight: 800, fontSize: '1rem' }}>Talk with me</div>
              <div style={{ fontSize: '.78rem', opacity: .92 }}>Sabyasachi's assistant · online</div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat" style={{ background: 'rgba(255,255,255,.2)', border: 0, color: '#fff', width: 30, height: 30, borderRadius: 8, cursor: 'pointer', display: 'grid', placeItems: 'center' }}>
              <X size={16} />
            </button>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: 16, background: '#f6f8fd', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {messages.map(bubble)}
            {typing && (
              <div style={{ alignSelf: 'flex-start', background: '#fff', border: '1px solid #e2eaf4', borderRadius: '16px 16px 16px 4px', padding: '12px 14px', display: 'flex', gap: 4 }}>
                {[0, 1, 2].map((d) => (
                  <span key={d} style={{ width: 6, height: 6, borderRadius: '50%', background: '#8a99ad', animation: `chatDot 1.1s ${d * 0.15}s infinite` }} />
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          {chips.length > 0 && (
            <div style={{ padding: '10px 12px 2px', background: '#fff', display: 'flex', gap: 6, flexWrap: 'wrap', borderTop: '1px solid #eef2f9', maxHeight: 112, overflowY: 'auto' }}>
              {chips.map((c) => (
                <button key={c} className="chat-chip" onClick={() => send(c)} disabled={typing}>{c}</button>
              ))}
            </div>
          )}

          <div style={{ padding: 12, background: '#fff', display: 'flex', gap: 8 }}>
            <input
              ref={inputRef}
              value={input}
              disabled={inputLocked}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') send(input); }}
              placeholder={inputLocked ? 'Pick an option above…' : placeholder}
              inputMode={flow?.step === 'phone' ? 'tel' : 'text'}
              style={{ flex: 1, border: '1px solid #e2eaf4', borderRadius: 12, padding: '10px 14px', fontSize: '.92rem', outline: 'none', fontFamily: 'inherit', background: inputLocked ? '#f6f8fd' : '#fff' }}
            />
            <button onClick={() => send(input)} disabled={inputLocked} aria-label="Send" style={{ background: 'var(--primary)', color: '#fff', border: 0, borderRadius: 12, width: 42, cursor: inputLocked ? 'default' : 'pointer', display: 'grid', placeItems: 'center', opacity: inputLocked ? 0.5 : 1 }}>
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
          background: 'linear-gradient(135deg, var(--primary), #6f8bff)', color: '#fff', border: 0, cursor: 'pointer', zIndex: 1000,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontWeight: 800, fontSize: '.95rem', fontFamily: 'inherit',
          boxShadow: '0 12px 30px rgba(82,113,255,.4)', animation: open ? 'none' : 'chatPulse 2.2s infinite'
        }}
      >
        {open ? <X size={22} /> : (<><MessageCircle size={22} /> Talk with me</>)}
      </button>
    </>
  );
}
