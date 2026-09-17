import React, { useState, useEffect } from 'react';
import { Terminal, Send } from 'lucide-react';

export default function Header({ onOpenTerminal }) {
  const [scrolled, setScrolled] = useState(false);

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
    { name: 'Resume', href: '#resume' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
      scrolled 
        ? 'bg-white/85 backdrop-blur-md border-b border-[#e2eaf4] py-3 shadow-xs' 
        : 'bg-transparent py-5'
    }`}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        
        {/* Brand Logo */}
        <a href="#hero" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 6px 16px rgba(82, 113, 255, 0.3)',
            flexShrink: 0
          }}>
            <img
              src="/assets/ssdb.png"
              alt="Sabyasachi Das Biswas"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
          <div>
            <span style={{ fontWeight: '800', fontSize: '1.15rem', color: '#182135', letterSpacing: '-0.02em' }}>
              Sabyasachi Das Biswas
            </span>
            <span style={{ display: 'block', fontSize: '0.74rem', color: '#5271ff', fontWeight: '700', letterSpacing: '0.04em' }}>
              SOFTWARE ENGINEER & AI RESEARCHER
            </span>
          </div>
        </a>

        {/* Navigation Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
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

        {/* Header Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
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

      </div>
    </header>
  );
}
