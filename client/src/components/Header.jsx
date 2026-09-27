import React, { useState, useEffect } from 'react';
import { Terminal, Menu, X } from 'lucide-react';

export default function Header({ onOpenTerminal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    { name: 'GitHub Streak', href: '#github' },
    { name: 'Resume', href: '#resume' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
      scrolled 
        ? 'bg-white/85 backdrop-blur-md border-b border-[#e2eaf4] py-3 shadow-xs' 
        : 'bg-transparent py-4'
    }`}>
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
              src="/assets/ssdb.png"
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
              style={{
                color: '#5e6e82',
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '0.94rem',
                transition: 'color 0.15s ease'
              }}
              onMouseEnter={(e) => e.target.style.color = '#5271ff'}
              onMouseLeave={(e) => e.target.style.color = '#5e6e82'}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Header Action Buttons - Desktop */}
        <div className="desktop-actions">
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
    </header>
  );
}
