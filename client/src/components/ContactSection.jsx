import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Linkedin, Github } from 'lucide-react';

export default function ContactSection({ profile }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  if (!profile) return null;

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    try {
      let isSuccess = false;
      let successMsg = '';

      // 1. Try local/Vercel Express API (/api/contact)
      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(formData)
        });

        if (res.ok) {
          const data = await res.json();
          isSuccess = true;
          successMsg = data.message || `Thank you ${formData.name}! Your message has been sent successfully.`;
        }
      } catch (backendErr) {
        console.warn('Backend API connection failed, attempting web form fallback...', backendErr);
      }

      // 2. Fallback to Formspree / Web3Forms if backend API is offline/not deployed
      if (!isSuccess) {
        try {
          const fallbackRes = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify({
              access_key: 'c9f80164-3204-4f51-b8ef-51a82f34e622', // Web3Forms free public token
              name: formData.name,
              email: formData.email,
              subject: formData.subject || 'Portfolio Inquiry',
              message: formData.message,
              to_email: 'sabyasachidasbiswas@gmail.com'
            })
          });

          if (fallbackRes.ok) {
            isSuccess = true;
            successMsg = `Thank you ${formData.name}! Your message has been sent directly to Sabyasachi.`;
          }
        } catch (fallbackErr) {
          console.warn('Form fallback failed:', fallbackErr);
        }
      }

      if (isSuccess) {
        setStatus({ type: 'success', text: successMsg });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({
          type: 'error',
          text: 'Message could not be sent. Please email directly at sabyasachidasbiswas@gmail.com.'
        });
      }
    } catch (err) {
      setStatus({ type: 'error', text: 'Something went wrong. Please try again or email directly.' });
    } finally {
      setSubmitting(false);
    }
  };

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

          {/* Direct Message Form */}
          <div className="card" style={{ padding: '36px', background: '#ffffff' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--text-heading)', marginBottom: '20px' }}>
              Send a Message
            </h3>

            {status && (
              <div style={{
                padding: '12px 16px',
                borderRadius: 'var(--radius-sm)',
                marginBottom: '20px',
                background: status.type === 'success' ? '#ecfdf5' : '#fff1f2',
                border: `1px solid ${status.type === 'success' ? '#10b981' : '#ff6b6b'}`,
                color: status.type === 'success' ? '#047857' : '#be123c',
                fontSize: '0.9rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                {status.type === 'success' ? <CheckCircle2 size={17} /> : <AlertCircle size={17} />}
                <span>{status.text}</span>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label className="form-label">Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your Name"
                    className="form-input"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Email *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    className="form-input"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Subject</label>
                <input
                  type="text"
                  name="subject"
                  placeholder="Software Engineering Inquiry"
                  className="form-input"
                  value={formData.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Message *</label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="Write your message here..."
                  className="form-textarea"
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" disabled={submitting} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                <Send size={18} /> {submitting ? 'Sending...' : 'Send Message'}
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
