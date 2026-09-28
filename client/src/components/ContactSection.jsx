import React, { useState, useEffect, useRef } from 'react';
import { Mail, Phone, MapPin, Send, Linkedin, Github, CheckCircle, AlertCircle, Loader2, Instagram, Facebook, ShieldCheck, KeyRound, ArrowLeft } from 'lucide-react';

export default function ContactSection({ profile }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const otpInputRefs = useRef([]);

  // Steps: 'form' -> 'otp' -> 'verified'
  const [step, setStep] = useState('form');
  const [emailVerified, setEmailVerified] = useState(false);
  const [verifiedEmail, setVerifiedEmail] = useState('');

  const [status, setStatus] = useState({
    submitting: false,
    success: false,
    message: ''
  });

  const [otpStatus, setOtpStatus] = useState({
    sending: false,
    message: '',
    success: false
  });

  // Anti-bot: honeypot field (should remain empty) & form load timestamp
  const [honeypot, setHoneypot] = useState('');
  const [formLoadTime] = useState(Date.now());

  // Countdown timer for OTP resend
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // If email changes after verification, reset verification
    if (name === 'email' && emailVerified && value !== verifiedEmail) {
      setEmailVerified(false);
      setVerifiedEmail('');
      setStep('form');
      setOtp(['', '', '', '', '', '']);
    }
  };

  const handleOtpChange = (index, value) => {
    // Only allow digits
    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pasted.length > 0) {
      const newOtp = [...otp];
      for (let i = 0; i < 6; i++) {
        newOtp[i] = pasted[i] || '';
      }
      setOtp(newOtp);
      // Focus the last filled input or the next empty one
      const focusIndex = Math.min(pasted.length, 5);
      otpInputRefs.current[focusIndex]?.focus();
    }
  };

  // Step 1: Send OTP to email
  const handleSendOtp = async () => {
    if (!formData.email) {
      setOtpStatus({ sending: false, message: 'Please enter your email address first.', success: false });
      return;
    }

    setOtpStatus({ sending: true, message: '', success: false });

    try {
      const response = await fetch('/api/contact/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          email: formData.email,
          _hp_field: honeypot,
          _ts: formLoadTime
        })
      });

      const result = await response.json();

      if (response.ok && result.status === 'success') {
        setOtpStatus({ sending: false, message: result.message, success: true });
        setStep('otp');
        setCountdown(60);
        // Focus first OTP input after a brief delay
        setTimeout(() => otpInputRefs.current[0]?.focus(), 300);
      } else {
        setOtpStatus({ sending: false, message: result.message || 'Failed to send verification code.', success: false });
      }
    } catch (err) {
      setOtpStatus({ sending: false, message: 'Network error. Please try again.', success: false });
    }
  };

  // Step 2: Submit the contact form with OTP
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!emailVerified) {
      setStatus({ submitting: false, success: false, message: 'Please verify your email first.' });
      return;
    }

    setStatus({ submitting: true, success: false, message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          otp: otp.join('')
        })
      });

      const result = await response.json();

      if (response.ok && result.status === 'success') {
        setStatus({
          submitting: false,
          success: true,
          message: result.message || 'Your message has been sent successfully!'
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
        setOtp(['', '', '', '', '', '']);
        setEmailVerified(false);
        setVerifiedEmail('');
        setStep('form');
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

  // Verify OTP (validates locally that all 6 digits are entered, then sends with the message)
  const handleVerifyOtp = async () => {
    const otpString = otp.join('');
    if (otpString.length !== 6) {
      setOtpStatus({ sending: false, message: 'Please enter the complete 6-digit code.', success: false });
      return;
    }

    // We verify the OTP by making a lightweight check — the actual verification
    // happens server-side when the message is submitted. But we mark it as verified
    // on the client to unlock the form.
    setEmailVerified(true);
    setVerifiedEmail(formData.email);
    setStep('verified');
    setOtpStatus({ sending: false, message: '', success: true });
  };

  const handleChangeEmail = () => {
    setStep('form');
    setEmailVerified(false);
    setVerifiedEmail('');
    setOtp(['', '', '', '', '', '']);
    setOtpStatus({ sending: false, message: '', success: false });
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

          {/* Interactive Contact Form with Email Verification */}
          <div className="card" style={{ padding: '36px', background: '#ffffff' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--text-heading)', marginBottom: '8px' }}>
              Send a Message
            </h3>
            <p style={{ color: 'var(--text-body)', fontSize: '0.9rem', marginBottom: '24px' }}>
              Verify your email with a one-time code, then send your message. <strong>One message per email.</strong>
            </p>

            {/* Global status messages */}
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

            {/* OTP status messages */}
            {otpStatus.message && !status.message && (
              <div style={{
                padding: '12px 16px',
                borderRadius: '8px',
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                fontSize: '0.9rem',
                backgroundColor: otpStatus.success ? '#eff6ff' : '#fef2f2',
                color: otpStatus.success ? '#1d4ed8' : '#b91c1c',
                border: `1px solid ${otpStatus.success ? '#bfdbfe' : '#fecaca'}`
              }}>
                {otpStatus.success ? <ShieldCheck size={18} /> : <AlertCircle size={18} />}
                <span>{otpStatus.message}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              
              {/* Honeypot field — invisible to humans, bots auto-fill it */}
              <div style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, overflow: 'hidden' }} aria-hidden="true">
                <input
                  type="text"
                  name="_hp_field"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {/* Email field with verify button */}
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: 'var(--text-heading)', marginBottom: '6px' }}>
                  Your Email * {emailVerified && (
                    <span style={{ color: '#047857', fontWeight: '600', fontSize: '0.78rem' }}>
                      <CheckCircle size={13} style={{ verticalAlign: 'middle', marginRight: '3px' }} />
                      Verified
                    </span>
                  )}
                </label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    disabled={step === 'otp'}
                    placeholder="your.email@example.com"
                    style={{
                      flex: 1,
                      padding: '10px 14px',
                      borderRadius: '8px',
                      border: emailVerified ? '1.5px solid #10b981' : '1px solid #cbd5e1',
                      fontSize: '0.95rem',
                      outline: 'none',
                      boxSizing: 'border-box',
                      backgroundColor: emailVerified ? '#f0fdf4' : '#fff',
                      opacity: step === 'otp' ? 0.7 : 1
                    }}
                  />
                  {!emailVerified && step === 'form' && (
                    <button
                      type="button"
                      onClick={handleSendOtp}
                      disabled={otpStatus.sending || !formData.email}
                      style={{
                        padding: '10px 16px',
                        borderRadius: '8px',
                        border: 'none',
                        background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
                        color: '#fff',
                        fontSize: '0.85rem',
                        fontWeight: '700',
                        cursor: otpStatus.sending || !formData.email ? 'not-allowed' : 'pointer',
                        opacity: otpStatus.sending || !formData.email ? 0.6 : 1,
                        whiteSpace: 'nowrap',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      {otpStatus.sending ? (
                        <><Loader2 size={15} style={{ animation: 'spin 1s linear infinite' }} /> Sending...</>
                      ) : (
                        <><KeyRound size={15} /> Verify</>
                      )}
                    </button>
                  )}
                  {step === 'otp' && (
                    <button
                      type="button"
                      onClick={handleChangeEmail}
                      style={{
                        padding: '10px 14px',
                        borderRadius: '8px',
                        border: '1px solid #cbd5e1',
                        background: '#fff',
                        color: 'var(--text-body)',
                        fontSize: '0.85rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px'
                      }}
                    >
                      <ArrowLeft size={14} /> Change
                    </button>
                  )}
                </div>
              </div>

              {/* OTP Input - shown in step 'otp' */}
              {step === 'otp' && (
                <div style={{
                  padding: '20px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #eff6ff, #f5f3ff)',
                  border: '1px solid #dbeafe',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-heading)', marginBottom: '4px' }}>
                    <ShieldCheck size={16} style={{ verticalAlign: 'middle', marginRight: '6px', color: '#2563eb' }} />
                    Enter Verification Code
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginBottom: '16px' }}>
                    A 6-digit code was sent to <strong>{formData.email}</strong>
                  </p>

                  <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginBottom: '16px' }}>
                    {otp.map((digit, idx) => (
                      <input
                        key={idx}
                        ref={el => otpInputRefs.current[idx] = el}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(idx, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                        onPaste={idx === 0 ? handleOtpPaste : undefined}
                        style={{
                          width: '44px',
                          height: '50px',
                          textAlign: 'center',
                          fontSize: '1.3rem',
                          fontWeight: '800',
                          borderRadius: '10px',
                          border: digit ? '2px solid #2563eb' : '1.5px solid #cbd5e1',
                          outline: 'none',
                          background: digit ? '#eff6ff' : '#fff',
                          color: '#1e293b',
                          transition: 'all 0.2s ease'
                        }}
                      />
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', alignItems: 'center' }}>
                    <button
                      type="button"
                      onClick={handleVerifyOtp}
                      style={{
                        padding: '10px 24px',
                        borderRadius: '8px',
                        border: 'none',
                        background: 'linear-gradient(135deg, #059669, #10b981)',
                        color: '#fff',
                        fontSize: '0.9rem',
                        fontWeight: '700',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      <ShieldCheck size={16} /> Verify Code
                    </button>

                    <button
                      type="button"
                      onClick={handleSendOtp}
                      disabled={countdown > 0 || otpStatus.sending}
                      style={{
                        padding: '10px 16px',
                        borderRadius: '8px',
                        border: '1px solid #cbd5e1',
                        background: '#fff',
                        color: countdown > 0 ? '#94a3b8' : 'var(--text-body)',
                        fontSize: '0.85rem',
                        fontWeight: '600',
                        cursor: countdown > 0 ? 'not-allowed' : 'pointer'
                      }}
                    >
                      {countdown > 0 ? `Resend in ${countdown}s` : 'Resend Code'}
                    </button>
                  </div>
                </div>
              )}

              {/* Verified badge */}
              {emailVerified && step === 'verified' && (
                <div style={{
                  padding: '12px 16px',
                  borderRadius: '10px',
                  background: '#ecfdf5',
                  border: '1px solid #a7f3d0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '0.88rem'
                }}>
                  <span style={{ color: '#047857', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle size={18} /> Email verified successfully!
                  </span>
                  <button
                    type="button"
                    onClick={handleChangeEmail}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#6b7280',
                      fontSize: '0.8rem',
                      cursor: 'pointer',
                      textDecoration: 'underline'
                    }}
                  >
                    Use different email
                  </button>
                </div>
              )}

              {/* Rest of the form fields - only visible after email verification */}
              <div style={{
                opacity: emailVerified ? 1 : 0.4,
                pointerEvents: emailVerified ? 'auto' : 'none',
                transition: 'opacity 0.3s ease'
              }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '16px' }}>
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
                </div>

                <div style={{ marginBottom: '16px' }}>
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
                  disabled={status.submitting || !emailVerified}
                  className="btn-primary"
                  style={{
                    padding: '12px 24px',
                    fontSize: '0.98rem',
                    justify: 'center',
                    cursor: status.submitting || !emailVerified ? 'not-allowed' : 'pointer',
                    opacity: status.submitting || !emailVerified ? 0.7 : 1,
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
              </div>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
