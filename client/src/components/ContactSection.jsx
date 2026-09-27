import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Linkedin, Github, CheckCircle, AlertCircle, Loader2, Instagram, Facebook } from 'lucide-react';

export default function ContactSection({ profile }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState({
    submitting: false,
    success: false,
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, success: false, message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (response.ok && result.status === 'success') {
        setStatus({
          submitting: false,
          success: true,
          message: result.message || 'Your message has been sent successfully!'
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({
          submitting: false,
          success: false,
          message: result.message || 'Failed to send message. Please try again.'
        });
      }
    } catch (err) {
      setStatus({
        submitting: false,
        success: false,
        message: 'Network error occurred. Please try again later.'
      });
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
          <div className="card" style={{ padding: '36px', background: '#f8fbff', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--text-heading)', marginBottom: '20px' }}>
                Direct Contact Details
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
            </div>

            <div style={{ borderTop: '1px solid #e2eaf4', paddingTop: '20px' }}>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-dim)', fontWeight: '700', marginBottom: '12px' }}>PROFILES:</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ padding: '8px 12px', fontSize: '0.85rem', justifyContent: 'center' }}>
                  <Github size={16} /> GitHub
                </a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ padding: '8px 12px', fontSize: '0.85rem', justifyContent: 'center' }}>
                  <Linkedin size={16} /> LinkedIn
                </a>
                <a href={profile.instagram || 'https://www.instagram.com/sabya.py/'} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ padding: '8px 12px', fontSize: '0.85rem', justifyContent: 'center' }}>
                  <Instagram size={16} /> Instagram
                </a>
                <a href={profile.facebook || 'https://www.facebook.com/profile.php?id=61555198880685'} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ padding: '8px 12px', fontSize: '0.85rem', justifyContent: 'center' }}>
                  <Facebook size={16} /> Facebook
                </a>
              </div>
            </div>

          </div>

          {/* Interactive Contact Form */}
          <div className="card" style={{ padding: '36px', background: '#ffffff' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--text-heading)', marginBottom: '8px' }}>
              Send a Message
            </h3>
            <p style={{ color: 'var(--text-body)', fontSize: '0.9rem', marginBottom: '24px' }}>
              Fill out the form below to send an email directly to my inbox via SMTP.
            </p>

            {status.message && (
              <div style={{
                padding: '12px 16px',
                borderRadius: '8px',
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                fontSize: '0.9rem',
                backgroundColor: status.success ? '#ecfdf5' : '#fef2f2',
                color: status.success ? '#047857' : '#b91c1c',
                border: `1px solid ${status.success ? '#a7f3d0' : '#fecaca'}`
              }}>
                {status.success ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                <span>{status.message}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: 'var(--text-heading)', marginBottom: '6px' }}>
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: '8px',
                      border: '1px solid #cbd5e1',
                      fontSize: '0.95rem',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: 'var(--text-heading)', marginBottom: '6px' }}>
                    Your Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: '8px',
                      border: '1px solid #cbd5e1',
                      fontSize: '0.95rem',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: 'var(--text-heading)', marginBottom: '6px' }}>
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Job Opportunity / Project Collaboration"
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    fontSize: '0.95rem',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: 'var(--text-heading)', marginBottom: '6px' }}>
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  placeholder="Hello Sabyasachi, I'd like to discuss a project..."
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    fontSize: '0.95rem',
                    outline: 'none',
                    boxSizing: 'border-box',
                    resize: 'vertical',
                    fontFamily: 'inherit'
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={status.submitting}
                className="btn-primary"
                style={{
                  padding: '12px 24px',
                  fontSize: '0.98rem',
                  justify: 'center',
                  cursor: status.submitting ? 'not-allowed' : 'pointer',
                  opacity: status.submitting ? 0.7 : 1,
                  marginTop: '4px'
                }}
              >
                {status.submitting ? (
                  <>
                    <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} /> Sending Message...
                  </>
                ) : (
                  <>
                    <Send size={18} /> Send Message Directly
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}

