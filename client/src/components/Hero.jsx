import React from 'react';
import { Github, Linkedin, Mail, ArrowRight, Download, Terminal, MapPin, Award, CheckCircle2 } from 'lucide-react';

export default function Hero({ profile, onOpenTerminal }) {
  if (!profile) return null;

  return (
    <section id="hero" style={{ paddingTop: 'clamp(95px, 12vw, 135px)', paddingBottom: '75px' }}>
      <div className="container">
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '48px',
          alignItems: 'center'
        }}>
          
          {/* Left Column: Headline & Intro */}
          <div>
            
            {/* Live status chip */}
            <div>
              <span className="status-chip">
                <span className="dot"></span>
                Currently ML Intern at Smart Eye
              </span>
            </div>

            {/* Top Category Badge (Matching reference image uppercase blue header) */}
            <span className="category-badge">
              FULL-STACK SOFTWARE & AI RESEARCH PORTFOLIO
            </span>

            <h1 style={{
              fontSize: 'clamp(2.6rem, 5vw, 3.8rem)',
              fontWeight: '800',
              lineHeight: '1.12',
              marginBottom: '20px',
              color: 'var(--text-heading)',
              letterSpacing: '-0.03em'
            }}>
              Engineering <span className="hero-gradient-text">Impactful</span> Software & AI Systems
            </h1>

            <h2 style={{
              fontSize: '1.2rem',
              fontWeight: '600',
              color: '#475569',
              marginBottom: '20px',
              lineHeight: '1.4'
            }}>
              Hi, I'm <strong style={{ color: 'var(--text-heading)' }}>{profile.name}</strong> — B.Tech Computer Science Undergraduate & Researcher
            </h2>

            <p style={{
              fontSize: '1.05rem',
              color: 'var(--text-body)',
              lineHeight: '1.7',
              marginBottom: '32px',
              maxWidth: '540px'
            }}>
              Currently an <strong style={{ color: 'var(--text-heading)' }}>ML Intern at Smart Eye</strong>, with prior research experience at <strong style={{ color: 'var(--text-heading)' }}>IIT Guwahati</strong> (YOLOv8 Edge Computer Vision on Raspberry Pi) and <strong style={{ color: 'var(--text-heading)' }}>MeitY</strong> (Multi-threaded Web Crawler in Flask/MongoDB). Passionate about scalable web platforms and algorithmic software engineering.
            </p>

            {/* Quick Meta Location & Academic Badge */}
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '32px', fontSize: '0.9rem', color: 'var(--text-body)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <MapPin size={16} color="var(--primary)" /> {profile.location}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Award size={16} color="var(--accent-emerald)" /> B.Tech CSE (Tripura University) • SGPA 8.0
              </span>
            </div>

            {/* Action Buttons (Inspired by reference primary blue button) */}
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '36px' }}>
              <a href="#projects" className="btn-primary">
                Explore Work <ArrowRight size={18} />
              </a>

              <a href="#resume" className="btn-secondary">
                <Download size={18} /> Resume
              </a>

              <button onClick={onOpenTerminal} className="btn-secondary" style={{ fontFamily: 'var(--font-mono)' }}>
                <Terminal size={17} color="var(--primary)" /> CLI Mode
              </button>
            </div>

            {/* Social Profiles */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: '700' }}>
                Links:
              </span>

              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="pill-tag" style={{ textDecoration: 'none' }}>
                <Github size={15} /> GitHub
              </a>

              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="pill-tag" style={{ textDecoration: 'none' }}>
                <Linkedin size={15} /> LinkedIn
              </a>

              <a href={`mailto:${profile.email}`} className="pill-tag" style={{ textDecoration: 'none' }}>
                <Mail size={15} /> Email
              </a>
            </div>

          </div>

          {/* Right Column: Research & Focus Card */}
          <div>
            <div className="card" style={{ padding: '32px', background: '#ffffff' }}>
              
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom: '18px',
                marginBottom: '20px',
                borderBottom: '1px solid #f0f5ff'
              }}>
                <div>
                  <span style={{ fontSize: '0.78rem', fontWeight: '800', color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    KEY HIGHLIGHTS
                  </span>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--text-heading)', marginTop: '2px' }}>
                    Core Engineering Competencies
                  </h3>
                </div>
                <div className="pill-tag-primary" style={{ fontSize: '0.78rem' }}>
                  2027 CS Grad
                </div>
              </div>

              {/* Bullets */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
                
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <CheckCircle2 size={18} color="var(--primary)" />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.96rem', fontWeight: '700', color: 'var(--text-heading)' }}>
                      IIT Guwahati Edge Drone Detection
                    </h4>
                    <p style={{ fontSize: '0.86rem', color: 'var(--text-body)' }}>
                      Quantized YOLOv8 deep neural models optimized for real-time surveillance on Raspberry Pi edge hardware.
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#ecfdf5', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <CheckCircle2 size={18} color="var(--accent-emerald)" />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.96rem', fontWeight: '700', color: 'var(--text-heading)' }}>
                      MeitY Multi-Threaded Web Crawler
                    </h4>
                    <p style={{ fontSize: '0.86rem', color: 'var(--text-body)' }}>
                      Python/Flask data extraction system with automated resource categorization into MongoDB.
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#f0f5ff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <CheckCircle2 size={18} color="var(--primary)" />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.96rem', fontWeight: '700', color: 'var(--text-heading)' }}>
                      Full-Stack MERN Architecture
                    </h4>
                    <p style={{ fontSize: '0.86rem', color: 'var(--text-body)' }}>
                      Socket.io real-time chat websockets, RESTful microservices, MongoDB schemas, and clean React UIs.
                    </p>
                  </div>
                </div>

              </div>

              {/* Skills Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', paddingTop: '18px', borderTop: '1px solid #f0f5ff' }}>
                <span className="pill-tag">Python</span>
                <span className="pill-tag">C++</span>
                <span className="pill-tag">React</span>
                <span className="pill-tag">Node.js</span>
                <span className="pill-tag">Express</span>
                <span className="pill-tag">MongoDB</span>
                <span className="pill-tag">OpenCV</span>
                <span className="pill-tag">MediaPipe</span>
                <span className="pill-tag">Linux</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
