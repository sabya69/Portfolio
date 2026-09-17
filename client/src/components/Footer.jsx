import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';

export default function Footer({ profile }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{
      background: '#f2f6fc',
      borderTop: '1px solid #e2eaf4',
      padding: '40px 0 26px 0',
      color: 'var(--text-body)'
    }}>
      <div className="container">
        
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          paddingBottom: '24px',
          borderBottom: '1px solid #e2eaf4',
          marginBottom: '24px'
        }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #5271ff 0%, #3b5bdb 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              fontWeight: '800',
              fontSize: '0.94rem'
            }}>
              SD
            </div>
            <span style={{ fontWeight: '800', fontSize: '1.05rem', color: 'var(--text-heading)' }}>
              Sabyasachi Das Biswas
            </span>
          </div>

          <div style={{ display: 'flex', gap: '16px' }}>
            {profile?.github && (
              <a href={profile.github} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-body)', transition: 'color 0.15s' }}>
                <Github size={19} />
              </a>
            )}
            {profile?.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-body)', transition: 'color 0.15s' }}>
                <Linkedin size={19} />
              </a>
            )}
            {profile?.email && (
              <a href={`mailto:${profile.email}`} style={{ color: 'var(--text-body)', transition: 'color 0.15s' }}>
                <Mail size={19} />
              </a>
            )}
          </div>

          <button
            onClick={scrollToTop}
            className="btn-secondary"
            style={{ padding: '8px 16px', fontSize: '0.85rem' }}
          >
            Back to Top <ArrowUp size={15} />
          </button>

        </div>

        <div style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-dim)' }}>
          © {new Date().getFullYear()} Sabyasachi Das Biswas. Built with Node.js, Express, React & MongoDB.
        </div>

      </div>
    </footer>
  );
}
