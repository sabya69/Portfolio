import React from 'react';
import { Mail, Phone, MapPin, Send, Linkedin, Github } from 'lucide-react';

export default function ContactSection({ profile }) {
  return (
    <section id="contact" style={{ background: '#ffffff', borderTop: '1px solid #e2eaf4' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 40px auto' }}>
          <span className="category-badge">LET'S CONNECT</span>
          <h2 className="section-title">
            Get In <span style={{ color: 'var(--primary)' }}>Touch</span>
          </h2>
          <p className="section-subtitle">
            Have an inquiry, research question, or full-stack software role in mind? Send a message below.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
          
          {/* Contact Details Card */}
          <div className="card" style={{ padding: '36px', background: '#f8fbff' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--text-heading)', marginBottom: '20px' }}>
              Direct Contact
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '32px' }}>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: '#ffffff', border: '1px solid #e2eaf4', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)' }}>
                  <Mail size={20} color="var(--primary)" />
                </div>
                <div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-dim)', textTransform: 'uppercase', fontWeight: '700' }}>Email</div>
                  <a href={`mailto:${profile.email}`} style={{ color: 'var(--text-heading)', textDecoration: 'none', fontWeight: '700', fontSize: '0.96rem' }}>
                    {profile.email}
                  </a>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: '#ffffff', border: '1px solid #e2eaf4', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)' }}>
                  <Phone size={20} color="var(--accent-emerald)" />
                </div>
                <div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-dim)', textTransform: 'uppercase', fontWeight: '700' }}>Phone</div>
                  <div style={{ color: 'var(--text-heading)', fontWeight: '700', fontSize: '0.96rem' }}>{profile.phone}</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: '#ffffff', border: '1px solid #e2eaf4', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)' }}>
                  <MapPin size={20} color="var(--accent-coral)" />
                </div>
                <div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-dim)', textTransform: 'uppercase', fontWeight: '700' }}>Location</div>
                  <div style={{ color: 'var(--text-heading)', fontWeight: '700', fontSize: '0.96rem' }}>{profile.location}</div>
                </div>
              </div>

            </div>

            <div style={{ borderTop: '1px solid #e2eaf4', paddingTop: '20px' }}>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-dim)', fontWeight: '700', marginBottom: '12px' }}>PROFILES:</div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ flex: 1, padding: '10px', justifyContent: 'center' }}>
                  <Github size={17} /> GitHub
                </a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ flex: 1, padding: '10px', justifyContent: 'center' }}>
                  <Linkedin size={17} /> LinkedIn
                </a>
              </div>
            </div>

          </div>

          {/* Connect Card */}
          <div className="card" style={{ padding: '40px', background: '#ffffff', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
              <Mail size={32} color="var(--primary)" />
            </div>

            <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--text-heading)', marginBottom: '8px' }}>
              Send an Email Directly
            </h3>
            <p style={{ color: 'var(--text-body)', fontSize: '0.96rem', maxWidth: '400px', marginBottom: '24px', lineHeight: '1.6' }}>
              Got a project, research inquiry, or job opportunity? Click below to send an email straight to my inbox.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%', maxWidth: '360px' }}>
              <a
                href={`mailto:${profile.email}?subject=Software%20Engineering%20Inquiry`}
                className="btn-primary"
                style={{ padding: '14px 24px', fontSize: '1rem', justifyContent: 'center', textDecoration: 'none' }}
              >
                <Send size={18} /> Compose Email ({profile.email})
              </a>

              <a
                href="https://docs.google.com/forms"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ padding: '12px 24px', fontSize: '0.94rem', justifyContent: 'center', textDecoration: 'none' }}
              >
                📋 Open Google Form
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
