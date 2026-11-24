import React from 'react';
import { Calendar, MapPin, ExternalLink, Github, CheckCircle, Globe } from 'lucide-react';

export default function Experience({ experience }) {
  if (!experience || experience.length === 0) return null;

  return (
    <section id="experience">
      <div className="container">
        
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 40px auto' }}>
          <span className="category-badge">RESEARCH & INDUSTRY</span>
          <h2 className="section-title">
            Internship <span style={{ color: 'var(--primary)' }}>Experience</span>
          </h2>
          <p className="section-subtitle">
            Hands-on research and engineering experience across an AI startup, a premier national research institute and a central government ministry.
          </p>
        </div>

        {/* Timeline */}
        <div style={{
          position: 'relative',
          maxWidth: '860px',
          margin: '0 auto',
          paddingLeft: '28px',
          className: 'timeline-container',
          borderLeft: '2px solid #c7d7f0'
        }}>
          {experience.map((exp, index) => (
            <div
              key={exp.id || index}
              style={{
                marginBottom: '36px',
                position: 'relative'
              }}
            >
              {/* Node Marker */}
              <div style={{
                position: 'absolute',
                left: '-37px',
                className: 'timeline-node',
                top: '4px',
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                background: exp.current ? 'var(--accent-emerald)' : '#ffffff',
                border: exp.current ? '3px solid #ffffff' : '3px solid var(--primary)',
                boxShadow: exp.current ? '0 0 0 4px rgba(16, 185, 129, 0.25)' : '0 0 0 4px #f2f6fc'
              }}></div>

              {/* Card */}
              <div className="card" style={{ padding: '32px', background: '#ffffff', ...(exp.current ? { borderColor: 'rgba(16, 185, 129, 0.45)' } : {}) }}>
                
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                  gap: '12px',
                  marginBottom: '16px'
                }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '2px' }}>
                      <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--text-heading)', margin: 0 }}>
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span style={{
                          display: 'inline-flex', alignItems: 'center', gap: '6px',
                          padding: '3px 10px', borderRadius: '9999px',
                          fontSize: '0.72rem', fontWeight: '700', letterSpacing: '0.04em',
                          color: '#047857', background: 'rgba(16, 185, 129, 0.12)',
                          border: '1px solid rgba(16, 185, 129, 0.35)'
                        }}>
                          <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'var(--accent-emerald)' }}></span>
                          CURRENTLY WORKING
                        </span>
                      )}
                    </div>
                    <h4 style={{ fontSize: '1.08rem', fontWeight: '700', color: 'var(--primary)' }}>
                      {exp.companyUrl ? (
                        <a
                          href={exp.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: 'inherit', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                        >
                          {exp.organization} <ExternalLink size={14} />
                        </a>
                      ) : exp.organization}
                    </h4>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                    <span className="pill-tag-primary" style={{ fontSize: '0.8rem' }}>
                      <Calendar size={13} /> {exp.period}
                    </span>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-body)', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: '500' }}>
                      <MapPin size={13} color="var(--primary)" /> {exp.location}
                    </span>
                  </div>
                </div>

                {/* Bullets */}
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px 0' }}>
                  {exp.highlights.map((point, pIdx) => (
                    <li
                      key={pIdx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '10px',
                        marginBottom: '10px',
                        color: 'var(--text-body)',
                        fontSize: '0.95rem',
                        lineHeight: '1.65'
                      }}
                    >
                      <CheckCircle size={16} color="var(--accent-emerald)" style={{ marginTop: '4px', flexShrink: 0 }} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Links */}
                {(exp.github || exp.companyUrl) && (
                  <div style={{ borderTop: '1px solid #f0f5ff', paddingTop: '16px', display: 'flex', justifyContent: 'flex-end', gap: '10px', flexWrap: 'wrap' }}>
                    {exp.companyUrl && (
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary"
                        style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                      >
                        <Globe size={15} /> Visit Company <ExternalLink size={14} />
                      </a>
                    )}
                    {exp.github && (
                      <a
                        href={exp.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary"
                        style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                      >
                        <Github size={15} /> Code Repository <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                )}

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
