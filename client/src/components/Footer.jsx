import React from 'react';
import { Github, Linkedin, Mail, FileText, Music, MapPin } from 'lucide-react';

const css = `
.sf { padding: 24px 16px 28px; }
.sf-card { max-width: 1420px; margin: 0 auto; background: #fff; border: 1px solid #cfd9e8; border-radius: 8px; overflow: hidden; color: #182135; }
.sf-title { display: flex; gap: 8px; padding: 8px 14px; background: #eef4fd; border-bottom: 1px solid #cfd9e8; font-size: .92rem; font-weight: 700; line-height: 1.4; }
.sf-title span:first-child { color: #1f4e9c; padding-right: 8px; border-right: 2px solid #1f4e9c; flex-shrink: 0; }
.sf-body { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 16px; padding: 10px 14px; }
.sf-avatar { width: 96px; height: auto; }
.sf-about { flex: 1 1 650px; min-width: 0; }
.sf-about h3 { font-size: 1.05rem; line-height: 1.3; color: #182135; }
.sf-about p { font-size: .85rem; color: #3d4a5f; }
.sf-pills { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 6px; list-style: none; }
.sf-pills li { display: flex; align-items: center; gap: 4px; padding: 3px 6px; border: 1px solid #d8e0ec; border-radius: 6px; font-size: .66rem; white-space: nowrap; }
.sf-dot { width: 8px; height: 8px; border-radius: 50%; background: #0f9d76; }
.sf-links { flex: 0 1 520px; flex-grow: .001; }
.sf-links > p { font-size: .82rem; margin-bottom: 4px; }
.sf-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 6px; }
.sf-grid a { display: flex; align-items: center; gap: 6px; min-height: 46px; padding: 6px 8px; border: 1px solid #cfd9e8; border-radius: 6px; color: #182135; text-decoration: none; font-size: .72rem; font-weight: 700; line-height: 1.25; }
.sf-grid a:hover { border-color: #5271ff; background: #f5f8ff; }
.sf-grid a:focus-visible { outline: 2px solid #5271ff; outline-offset: 2px; }
.sf-grid svg { flex-shrink: 0; }
.sf-grid small { display: block; font-weight: 400; color: #5e6e82; }
`;

export default function Footer({ profile }) {
  const github = profile?.github || 'https://github.com/sabya69';

  return (
    <footer className="sf">
      <style>{css}</style>
      <div className="sf-card">
        <h2 className="sf-title">
          <span>05</span>
          <span>THE ‘CHAI & CODE’ DEVELOPER WORKSPACE & INTERACTIVE QUICK-LINKS</span>
        </h2>

        <div className="sf-body">
          <img className="sf-avatar" src="/assets/footer-avatar.png" alt="Cartoon of Sabyasachi coding with a cup of chai" />

          <div className="sf-about">
            <h3>Chai, Code & Gym ☕💻🏋️</h3>
            <p>Blending lines of code to build a personality of its own</p>
            <ul className="sf-pills">
              <li><span className="sf-dot" /> Currently Coding in Python & React</li>
              <li><Music size={13} /> Listening to Lo-Fi Focus Beats</li>
              <li>💪 Gym completed today</li>
              <li><MapPin size={13} color="#d63b3b" /> Agartala, India</li>
            </ul>
          </div>

          <div className="sf-links">
            <p>Quick-access cards</p>
            <div className="sf-grid">
              <a href={github} target="_blank" rel="noopener noreferrer">
                <Github size={18} />
                <span>View GitHub<small>(sabya69)</small></span>
              </a>
              <a href={profile?.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin size={18} color="#0a66c2" />
                <span>Connect on LinkedIn</span>
              </a>
              <a href={`mailto:${profile?.email}`}>
                <Mail size={18} color="#1f5fc4" />
                <span>Email Me</span>
              </a>
              <a href="/assets/sabyasachidasbiswas.pdf" download>
                <FileText size={18} color="#7c4ddb" />
                <span>Grab My Resume<small>(PDF)</small></span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
