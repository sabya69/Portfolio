import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Github, ExternalLink, Search, Maximize2, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import ProjectShowcaseModal from './ProjectShowcaseModal.jsx';
import { Note, Icon } from './Doodle.jsx';

const CATEGORY_COLORS = {
  'Full Stack / Web': '#5271ff',
  'AI/ML & Computer Vision': '#8b5cf6',
  'Systems & Data': '#10b981'
};
const colorFor = (cat) => CATEGORY_COLORS[(cat || '').trim()] || '#5271ff';
const hostOf = (url) => {
  try { return new URL(url).host; } catch (_) { return ''; }
};

/* Margin doodles: [left note, right note, lower right note, icon, second icon] */
const DOODLES = {
  'proj-6': ['Built for MeitY!', 'Many threads, one crawl tree 🌳', 'Hunts down broken links', 'web', 'db'],
  'proj-2': ['Spotting drones in the sky 🛸', 'Runs on a Raspberry Pi!', 'Quantized for more FPS ⚡', 'drone', 'gear'],
  'proj-1': ['Type with your eyes 👀', 'Blink to click!', 'Made for accessibility', 'eye', 'spark'],
  'proj-3': ['Say hi, instantly 💬', 'Powered by Socket.io', 'Private and group rooms', 'chat', 'db'],
  'proj-4': ['Tasks, sorted ✅', 'Role-based access 🔐', 'Full CRUD REST APIs', 'db', 'gear'],
  'proj-5': ['For the CoRE Lab, IIT Guwahati', 'Live on Vercel 🚀', 'Easy for the lab to update', 'web', 'code'],
  'proj-7': ['No peeking! 🧐', 'Watches gaze and faces', 'YOLOv8 + React', 'eye', 'code'],
};
// used for projects added later (from the database)
const BY_CATEGORY = {
  'Full Stack / Web': ['Front to back 🧩', 'Built for the web', 'Try it out!', 'web', 'code'],
  'AI/ML & Computer Vision': ['Teaching machines to see 👀', 'Python at work 🐍', 'Models in action', 'eye', 'spark'],
  'Systems & Data': ['Under the hood ⚙️', 'Data, organised', 'Built to scale up', 'db', 'gear'],
};

// The path data takes through each project
const FLOWS = {
  'proj-6': ['Start URL', 'Crawler threads', 'MongoDB', 'Flask report'],
  'proj-2': ['Camera', 'OpenCV', 'YOLOv8 on Pi', 'Drone alert'],
  'proj-1': ['Webcam', 'MediaPipe', 'Smoothing', 'PyAutoGUI'],
  'proj-3': ['Browser', 'Socket.io', 'Express', 'MongoDB'],
  'proj-4': ['Dashboard', 'REST API', 'Role check', 'MongoDB'],
  'proj-5': ['HTML, CSS, JS', 'Vercel', 'Visitors'],
  'proj-7': ['Webcam', 'YOLOv8 + OpenCV', 'Node.js', 'React alerts'],
};

/* Browser-window style preview with crossfading screenshots + 3D tilt */
function BrowserStage({ project, color }) {
  const images = project.images || [];
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const frameRef = useRef(null);

  useEffect(() => { setIdx(0); }, [project.id]);

  useEffect(() => {
    if (images.length < 2 || paused) return undefined;
    const t = setInterval(() => setIdx((i) => (i + 1) % images.length), 4200);
    return () => clearInterval(t);
  }, [images.length, paused, project.id]);

  const onMove = (e) => {
    const el = frameRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1100px) rotateY(${px * 7}deg) rotateX(${-py * 6}deg) translateZ(0)`;
  };
  const onLeave = () => {
    setPaused(false);
    if (frameRef.current) frameRef.current.style.transform = 'perspective(1100px) rotateY(0) rotateX(0)';
  };

  const go = (d) => setIdx((i) => (i + d + images.length) % images.length);
  const address = project.live ? hostOf(project.live) : project.github ? project.github.replace('https://', '') : 'project preview';

  return (
    <div className="pe-stage-art" style={{ '--c': color }}>
      <span className="pe-blob pe-blob-a" />
      <span className="pe-blob pe-blob-b" />

      {/* floating tech badges */}
      {project.techStack.slice(0, 3).map((t, i) => (
        <span key={t} className={`pe-float pe-float-${i}`} style={{ color }}>{t}</span>
      ))}

      <div
        ref={frameRef}
        className="pe-frame"
        onMouseMove={onMove}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={onLeave}
      >
        <div className="pe-frame-bar">
          <span style={{ background: '#ff6b6b' }} />
          <span style={{ background: '#f59e0b' }} />
          <span style={{ background: '#10b981' }} />
          <div className="pe-url">{address}</div>
        </div>

        <div className="pe-screen">
          {images.length === 0 && <div className="pe-empty">No preview available</div>}
          {images.map((img, i) => (
            <div key={img.url} className="pe-slide" style={{ opacity: i === idx ? 1 : 0 }}>
              <img src={img.url} alt="" aria-hidden="true" className="pe-slide-bg" />
              <img src={img.url} alt={img.caption || project.title} className="pe-slide-img" loading="lazy" />
            </div>
          ))}

          {images.length > 1 && (
            <>
              <button className="pe-arrow pe-arrow-l" onClick={() => go(-1)} aria-label="Previous screenshot"><ChevronLeft size={18} /></button>
              <button className="pe-arrow pe-arrow-r" onClick={() => go(1)} aria-label="Next screenshot"><ChevronRight size={18} /></button>
            </>
          )}
        </div>
      </div>

      {images.length > 0 && (
        <div className="pe-caption">
          <div className="pe-dots">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                aria-label={`Screenshot ${i + 1}`}
                className={i === idx ? 'on' : ''}
                style={i === idx ? { background: color } : undefined}
              />
            ))}
          </div>
          <span>{images[idx]?.caption}</span>
        </div>
      )}
    </div>
  );
}

export default function Projects({ projects }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeId, setActiveId] = useState(null);
  const [showcase, setShowcase] = useState(null);

  const categories = ['All', 'Full Stack / Web', 'AI/ML & Computer Vision', 'Systems & Data'];

  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return projects.filter((p) => {
      const cat = (p.category || '').trim();
      const okCat = selectedCategory === 'All' || cat === selectedCategory;
      const okSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q)) ||
        p.highlights.some((h) => h.toLowerCase().includes(q));
      return okCat && okSearch;
    });
  }, [projects, selectedCategory, searchQuery]);

  const active = filtered.find((p) => p.id === activeId) || filtered[0];
  const activeIndex = active ? filtered.indexOf(active) : -1;
  const color = active ? colorFor(active.category) : '#5271ff';
  const doodle = active && (DOODLES[active.id] || BY_CATEGORY[(active.category || '').trim()] || BY_CATEGORY['Full Stack / Web']);

  return (
    <section id="projects" style={{ background: '#ffffff', borderTop: '1px solid #e2eaf4', borderBottom: '1px solid #e2eaf4' }}>
      <style>{`
        .pe-layout { display: grid; grid-template-columns: 330px minmax(0, 1fr); gap: 28px; align-items: start; }
        .pe-list { display: flex; flex-direction: column; gap: 8px; position: sticky; top: 90px; max-height: calc(100vh - 120px); overflow-y: auto; padding: 4px 6px 4px 2px; }
        .pe-item { text-align: left; background: #f8fbff; border: 1px solid #e2eaf4; border-radius: 14px; padding: 14px 16px; cursor: pointer; display: flex; gap: 14px; align-items: center; position: relative; transition: all .25s cubic-bezier(.4,0,.2,1); font-family: inherit; }
        .pe-item:hover { background: #fff; border-color: #c7d7f0; transform: translateX(3px); }
        .pe-item.on { background: #fff; border-color: transparent; box-shadow: 0 14px 34px rgba(82,113,255,.14), 0 0 0 1.5px var(--c); transform: translateX(6px); }
        .pe-num { font-family: var(--font-mono); font-size: .78rem; font-weight: 600; color: var(--text-dim); min-width: 24px; transition: color .2s; }
        .pe-item.on .pe-num { color: var(--c); }
        .pe-item-title { font-weight: 800; color: var(--text-heading); font-size: .96rem; line-height: 1.3; }
        .pe-item-cat { font-size: .74rem; color: var(--text-dim); margin-top: 2px; display: flex; align-items: center; gap: 6px; }
        .pe-item-cat i { width: 7px; height: 7px; border-radius: 50%; background: var(--c); display: inline-block; }

        .pe-chips { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 7px; }
        .pe-chips em { font-style: normal; font-size: .68rem; font-weight: 600; padding: 1px 8px; border-radius: 99px; background: var(--primary-light); color: var(--text-body); }
        .pe-by { display: flex; justify-content: flex-end; align-items: center; gap: 10px; margin-bottom: 14px; font-size: .72rem; line-height: 1.3; }
        .pe-by img { width: 38px; height: 38px; border-radius: 50%; }
        .pe-by b { display: block; font-size: .84rem; color: var(--text-heading); }
        .pe-flow { list-style: none; display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 0 0 18px; }
        .pe-flow li { display: flex; align-items: center; gap: 8px; font: 600 .76rem var(--font-mono); color: var(--text-heading); }
        .pe-flow li { padding: 7px 12px; background: #fff; border: 1.5px solid var(--c); border-radius: 10px; position: relative; }
        .pe-flow li + li { margin-left: 18px; }
        .pe-flow li + li::before { content: '→'; position: absolute; right: calc(100% + 7px); color: var(--c); }
        .pe-panel { background: linear-gradient(180deg, #fbfcff, #f3f6ff); border: 1px solid #e2eaf4; border-radius: 24px; padding: 26px; box-shadow: 0 24px 60px rgba(82,113,255,.08); animation: peIn .45s cubic-bezier(.2,.8,.2,1); }
        @keyframes peIn { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }

        .pe-stage-art { position: relative; padding: 34px 26px 14px; border-radius: 18px; overflow: hidden; background: radial-gradient(120% 90% at 50% 0%, color-mix(in srgb, var(--c) 14%, #fff) 0%, #fff 70%); border: 1px solid #e8eefb; }
        .pe-blob { position: absolute; border-radius: 50%; filter: blur(40px); opacity: .5; pointer-events: none; background: var(--c); animation: peDrift 9s ease-in-out infinite alternate; }
        .pe-blob-a { width: 180px; height: 180px; left: -50px; top: -40px; opacity: .22; }
        .pe-blob-b { width: 220px; height: 220px; right: -70px; bottom: -60px; opacity: .16; animation-delay: -4s; }
        @keyframes peDrift { to { transform: translate(24px, 18px) scale(1.12); } }

        .pe-float { position: absolute; z-index: 3; background: #fff; border: 1px solid #e2eaf4; border-radius: 999px; padding: 5px 12px; font-family: var(--font-mono); font-size: .74rem; font-weight: 600; box-shadow: 0 10px 24px rgba(24,33,53,.1); animation: peFloat 5s ease-in-out infinite; }
        .pe-float-0 { top: 10px; right: 6%; }
        .pe-float-1 { top: 46%; left: 0; animation-delay: -1.6s; }
        .pe-float-2 { bottom: 64px; right: 1%; animation-delay: -3.2s; }
        @keyframes peFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-9px); } }

        .pe-frame { position: relative; z-index: 2; background: #fff; border-radius: 14px; border: 1px solid #dfe7f6; box-shadow: 0 30px 60px rgba(24,33,53,.16), 0 6px 14px rgba(24,33,53,.06); overflow: hidden; transition: transform .25s ease-out; will-change: transform; }
        .pe-frame-bar { display: flex; align-items: center; gap: 7px; padding: 10px 14px; background: #f3f6fc; border-bottom: 1px solid #e4ebf7; }
        .pe-frame-bar > span { width: 10px; height: 10px; border-radius: 50%; }
        .pe-url { margin-left: 10px; flex: 1; background: #fff; border: 1px solid #e4ebf7; border-radius: 8px; padding: 3px 12px; font-size: .74rem; color: var(--text-dim); font-family: var(--font-mono); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .pe-screen { position: relative; aspect-ratio: 16 / 10; background: #eef2fb; overflow: hidden; }
        .pe-slide { position: absolute; inset: 0; transition: opacity .7s ease; }
        .pe-slide-bg { position: absolute; inset: -20px; width: calc(100% + 40px); height: calc(100% + 40px); object-fit: cover; filter: blur(22px) saturate(1.2); opacity: .55; }
        .pe-slide-img { position: relative; width: 100%; height: 100%; object-fit: contain; }
        .pe-empty { position: absolute; inset: 0; display: grid; place-items: center; color: var(--text-dim); font-weight: 600; }
        .pe-arrow { position: absolute; top: 50%; transform: translateY(-50%); width: 34px; height: 34px; border-radius: 50%; border: 0; background: rgba(255,255,255,.92); box-shadow: 0 6px 16px rgba(24,33,53,.2); color: var(--text-heading); cursor: pointer; display: grid; place-items: center; opacity: 0; transition: opacity .2s; z-index: 2; }
        .pe-screen:hover .pe-arrow { opacity: 1; }
        .pe-arrow-l { left: 10px; } .pe-arrow-r { right: 10px; }

        .pe-caption { position: relative; z-index: 2; display: flex; align-items: center; gap: 14px; padding-top: 14px; font-size: .82rem; color: var(--text-body); min-height: 40px; }
        .pe-dots { display: flex; gap: 6px; flex-shrink: 0; }
        .pe-dots button { width: 8px; height: 8px; border-radius: 99px; border: 0; padding: 0; background: #cfd9ee; cursor: pointer; transition: all .3s; }
        .pe-dots button.on { width: 24px; }

        .pe-tag { display: inline-flex; align-items: center; gap: 7px; font-size: .78rem; font-weight: 700; padding: 5px 12px; border-radius: 999px; color: var(--c); background: color-mix(in srgb, var(--c) 10%, #fff); border: 1px solid color-mix(in srgb, var(--c) 28%, #fff); }
        .pe-hl { list-style: none; padding: 0; margin: 0; display: grid; gap: 10px; }
        .pe-hl li { display: flex; gap: 12px; font-size: .94rem; line-height: 1.6; color: var(--text-body); }
        .pe-hl li::before { content: ''; flex: 0 0 8px; height: 8px; margin-top: 9px; border-radius: 50%; background: var(--c); box-shadow: 0 0 0 4px color-mix(in srgb, var(--c) 16%, #fff); }
        .pe-tech { background: #fff; border: 1px solid #e2eaf4; color: var(--text-heading); padding: 5px 11px; border-radius: 8px; font-size: .78rem; font-weight: 600; font-family: var(--font-mono); }
        .pe-btn { display: inline-flex; align-items: center; gap: 8px; padding: 10px 18px; border-radius: 12px; font-weight: 700; font-size: .88rem; cursor: pointer; text-decoration: none; font-family: inherit; transition: all .22s; }
        .pe-btn-main { background: var(--c); color: #fff; border: 0; box-shadow: 0 8px 20px color-mix(in srgb, var(--c) 40%, transparent); }
        .pe-btn-main:hover { transform: translateY(-2px); box-shadow: 0 12px 26px color-mix(in srgb, var(--c) 50%, transparent); }
        .pe-btn-ghost { background: #fff; color: var(--text-heading); border: 1px solid #e2eaf4; }
        .pe-btn-ghost:hover { border-color: var(--c); color: var(--c); transform: translateY(-2px); }

        @media (max-width: 960px) {
          .pe-layout { grid-template-columns: 1fr; }
          .pe-list { position: static; max-height: none; flex-direction: row; overflow-x: auto; padding: 4px 2px 12px; scroll-snap-type: x proximity; }
          .pe-item { flex: 0 0 230px; scroll-snap-align: start; }
          .pe-item.on, .pe-item:hover { transform: none; }
        }
        @media (max-width: 560px) {
          .pe-panel { padding: 14px; }
          .pe-stage-art { padding: 26px 10px 8px; }
          .pe-float { display: none; }
        }
        @media (prefers-reduced-motion: reduce) { .pe-blob, .pe-float, .pe-panel { animation: none; } }
      `}</style>

      <div className="container dd-container">
        <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 36px auto' }}>
          <span className="category-badge">SOFTWARE DELIVERABLES</span>
          <h2 className="section-title">
            Interactive <span style={{ color: 'var(--primary)' }}>Project Showroom</span>
          </h2>
          <p className="section-subtitle" style={{ marginBottom: 0 }}>
            Pick a project to preview it live: screenshots, highlights, tech stack and links in one place.
          </p>
        </div>

        {/* Filters & search */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap', marginBottom: 28 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  background: selectedCategory === cat ? 'var(--primary)' : '#ffffff',
                  color: selectedCategory === cat ? '#ffffff' : '#5e6e82',
                  border: selectedCategory === cat ? '1px solid var(--primary)' : '1px solid #e2eaf4',
                  fontWeight: 700, fontSize: '0.88rem', padding: '8px 16px', borderRadius: 'var(--radius-md)', cursor: 'pointer',
                  boxShadow: selectedCategory === cat ? '0 6px 16px rgba(82, 113, 255, 0.3)' : 'var(--shadow-sm)',
                  transition: 'all 0.2s ease', fontFamily: 'inherit'
                }}
              >
                {cat}
              </button>
            ))}
          </div>
          <div style={{ position: 'relative' }}>
            <Search size={16} color="var(--primary)" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              placeholder="Search tech or title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ background: '#fff', border: '1px solid #e2eaf4', borderRadius: 'var(--radius-md)', padding: '8px 12px 8px 36px', color: 'var(--text-heading)', fontSize: '0.88rem', outline: 'none', width: 220, fontFamily: 'inherit' }}
            />
          </div>
        </div>

        {!active ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-dim)', fontWeight: 600 }}>
            No projects match your filter.
          </div>
        ) : (
          <div className="dd-gutter">
            {/* re-keyed so the arrows redraw for each project */}
            <div className="dd-notes" key={active.id}>
              <Icon name={doodle[3]} className="dd-icon-l" style={{ top: -10 }} />
              <Note side="left" top={70}>{doodle[0]}</Note>
              <Note side="right" top={40}>{doodle[1]}</Note>
              <Icon name="spark" className="dd-icon-r" style={{ top: 270 }} />
              <Note side="right" top={420}>{doodle[2]}</Note>
              <Icon name={doodle[4]} className="dd-icon-r" style={{ top: 600 }} />
            </div>
          <div className="pe-layout">
            {/* Project index */}
            <div className="pe-list" role="tablist" aria-label="Projects">
              {filtered.map((p, i) => (
                <button
                  key={p.id}
                  role="tab"
                  aria-selected={p.id === active.id}
                  className={`pe-item ${p.id === active.id ? 'on' : ''}`}
                  style={{ '--c': colorFor(p.category) }}
                  onClick={() => setActiveId(p.id)}
                >
                  <span className="pe-num">{String(i + 1).padStart(2, '0')}</span>
                  <span style={{ minWidth: 0 }}>
                    <span className="pe-item-title" style={{ display: 'block' }}>{p.title}</span>
                    <span className="pe-item-cat"><i /> {(p.category || '').trim()}</span>
                    <span className="pe-chips">{p.techStack.slice(0, 3).map((t) => <em key={t}>{t}</em>)}</span>
                  </span>
                </button>
              ))}
            </div>

            {/* Project stage */}
            <div key={active.id} className="pe-panel" style={{ '--c': color }}>
              <div className="pe-by">
                <img src="/assets/sabya-avatar.png" alt="" />
                <span>Built by<b>Sabyasachi Das Biswas</b></span>
              </div>
              <BrowserStage project={active} color={color} />

              <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', margin: '24px 0 10px' }}>
                <span className="pe-tag">{(active.category || '').trim()}</span>
                {active.featured && <span className="pe-tag" style={{ '--c': '#f59e0b' }}>★ Featured</span>}
                <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: '.8rem', color: 'var(--text-dim)' }}>
                  {String(activeIndex + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}
                </span>
              </div>

              <h3 style={{ fontSize: 'clamp(1.35rem, 3vw, 1.8rem)', fontWeight: 800, color: 'var(--text-heading)', letterSpacing: '-0.02em', marginBottom: 16 }}>
                {active.title}
              </h3>

              {FLOWS[active.id] && (
                <ol className="pe-flow" aria-label="How it works">
                  {FLOWS[active.id].map((step) => <li key={step}>{step}</li>)}
                </ol>
              )}

              <ul className="pe-hl">
                {active.highlights.map((h, i) => <li key={i}>{h}</li>)}
              </ul>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, margin: '22px 0' }}>
                {active.techStack.map((t) => <span key={t} className="pe-tech">{t}</span>)}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {active.live && (
                  <a href={active.live} target="_blank" rel="noopener noreferrer" className="pe-btn pe-btn-main">
                    <ExternalLink size={16} /> Live demo <ArrowUpRight size={15} />
                  </a>
                )}
                {active.github && (
                  <a href={active.github} target="_blank" rel="noopener noreferrer" className={`pe-btn ${active.live ? 'pe-btn-ghost' : 'pe-btn-main'}`}>
                    <Github size={16} /> Source code
                  </a>
                )}
                <button onClick={() => setShowcase(active)} className="pe-btn pe-btn-ghost">
                  <Maximize2 size={15} /> Full showcase
                </button>
              </div>
            </div>
          </div>
          </div>
        )}
      </div>

      {showcase && <ProjectShowcaseModal project={showcase} onClose={() => setShowcase(null)} />}
    </section>
  );
}
