import React, { useState, useEffect } from 'react';
import { Terminal, Menu, X, Image } from 'lucide-react';
import Gallery from './Gallery.jsx';

export default function Header({ onOpenTerminal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [galleryOpen, setGalleryOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#hero' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'GitHub', href: '#github' },
    { name: 'Resume', href: '#resume' },
    { name: 'Contact', href: '#contact' }
  ];

  // Highlight the nav link of the section currently in view
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    navLinks.forEach((l) => {
      const el = document.getElementById(l.href.slice(1));
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        
        {/* Brand Logo */}
        <a href="#hero" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '10px',
            overflow: 'hidden',
            boxShadow: '0 4px 14px rgba(82, 113, 255, 0.3)',
            flexShrink: 0
          }}>
            <img
              src="/assets/sabya-avatar.png"
              alt="Sabyasachi Das Biswas"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
          <div>
            <span style={{ fontWeight: '800', fontSize: 'clamp(0.95rem, 3.5vw, 1.12rem)', color: '#182135', letterSpacing: '-0.02em', display: 'block', lineHeight: '1.2' }}>
              Sabyasachi Das Biswas
            </span>
            <span style={{ display: 'block', fontSize: '0.68rem', color: '#5271ff', fontWeight: '700', letterSpacing: '0.04em' }}>
              SOFTWARE ENGINEER & AI RESEARCHER
            </span>
          </div>
        </a>

        {/* Navigation Links - Desktop */}
        <nav className="desktop-nav">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`nav-link ${activeId === link.href.slice(1) ? 'active' : ''}`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Header Action Buttons - Desktop */}
        <div className="desktop-actions">
          <button type="button" onClick={() => setGalleryOpen(true)} className="btn-secondary" style={{ padding: '8px 14px', fontSize: '0.88rem' }}>
            <Image size={15} color="var(--primary)" /> Gallery
          </button>
          <button
            onClick={onOpenTerminal}
            className="btn-secondary"
            style={{ padding: '8px 16px', fontSize: '0.88rem', fontFamily: 'var(--font-mono)' }}
            title="Open Interactive Terminal"
          >
            <Terminal size={15} color="var(--primary)" /> CLI Mode
          </button>

          <a
            href="#contact"
            className="btn-primary"
            style={{ padding: '8px 18px', fontSize: '0.88rem' }}
          >
            Connect
          </a>
        </div>

        {/* Mobile Toggle Button */}
        <button
          className="mobile-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>

      {/* Mobile Dropdown Navigation Menu */}
      <div className={`mobile-nav-menu ${mobileMenuOpen ? 'open' : ''}`}>
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setMobileMenuOpen(false)}
            style={{
              color: '#182135',
              textDecoration: 'none',
              fontWeight: '700',
              fontSize: '0.98rem',
              padding: '10px 0',
              borderBottom: '1px solid #f0f5ff'
            }}
          >
            {link.name}
          </a>
        ))}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingTop: '10px' }}>
          <button type="button" onClick={() => { setMobileMenuOpen(false); setGalleryOpen(true); }} className="btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
            <Image size={16} color="var(--primary)" /> Gallery
          </button>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenTerminal();
            }}
            className="btn-secondary"
            style={{ width: '100%', justifyContent: 'center', fontFamily: 'var(--font-mono)' }}
          >
            <Terminal size={16} color="var(--primary)" /> Open CLI Mode
          </button>

          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center' }}
          >
            Connect
          </a>
        </div>
      </div>
      {galleryOpen && <Gallery onClose={() => setGalleryOpen(false)} />}
    </header>
  );
}
