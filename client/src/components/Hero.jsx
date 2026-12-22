import React from 'react';
import { Github, Linkedin, Mail, Instagram, ArrowRight, FileText, Terminal, MapPin, GraduationCap, Briefcase, Coffee } from 'lucide-react';
import { Note, Icon } from './Doodle.jsx';
import './Hero.css';

export default function Hero({ profile, onOpenTerminal }) {
  if (!profile) return null;
  const [first, ...rest] = profile.name.split(' ');
  const links = [
    [Github, 'GitHub', profile.github],
    [Linkedin, 'LinkedIn', profile.linkedin],
    [Mail, 'Email', `mailto:${profile.email}`],
    [Instagram, 'Instagram', profile.instagram],
  ];

  return (
    <section id="hero" className="hr">
      <div className="container hr-grid">
        <div>
          <span className="status-chip">✨ Full-stack &amp; AI/ML engineer</span>
          <h1 className="hr-name"><span>{first}</span><br />{rest.join(' ')}</h1>
          <p className="hr-role">Building intelligent systems and scalable software, from edge to cloud.</p>
          <div className="hr-row">
            <span className="pill-tag"><MapPin size={15} /> {profile.location}</span>
            <span className="pill-tag"><GraduationCap size={15} /> B.Tech CSE, Tripura University (SGPA 8.0)</span>
            <span className="pill-tag"><Briefcase size={15} /> ML Intern at Smart Eye</span>
            <span className="pill-tag"><Coffee size={15} /> Football, gym and chai</span>
          </div>
          <div className="hr-row">
            <a href="#projects" className="btn-primary">Explore work <ArrowRight size={17} /></a>
            <a href="#resume" className="btn-secondary">View resume <FileText size={17} /></a>
            <button type="button" onClick={onOpenTerminal} className="btn-secondary hr-cli"><Terminal size={17} /> CLI mode</button>
          </div>
          <div className="hr-row">
            {links.filter((l) => l[2]).map(([I, label, href]) => (
              <a key={label} className="hr-link" href={href} target="_blank" rel="noopener noreferrer"><I size={17} /> {label}</a>
            ))}
          </div>
        </div>

        <div className="hr-side">
          <div className="hr-card">
            <div className="hr-big" aria-hidden="true">SABYA</div>
            <img src="/assets/sabya.webp" alt="Illustration of Sabyasachi taking a mirror selfie" />
            <span className="hr-now"><i /> Currently ML Intern at Smart Eye</span>
          </div>
          <p className="hr-focus"><b>Current focus:</b> {['Computer Vision', 'Edge AI', 'Full-Stack', 'YOLOv8'].map((t) => <span key={t}>{t}</span>)}</p>

          <div className="hr-doodles">
            <Note side="left" top={90}>Gym &amp; code 🏋️</Note>
            <Note side="right" top={20}>That’s me! ⚡</Note>
            <Note side="right" top={230}>Call me Sabya 👋</Note>
            <Icon name="code" className="dd-icon-r" style={{ top: 370 }} />
            <Icon name="spark" className="dd-icon-l" style={{ top: 360 }} />
          </div>
        </div>
      </div>
    </section>
  );
}
