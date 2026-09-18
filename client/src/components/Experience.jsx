import React, { useState } from 'react';
import { Calendar, MapPin, ExternalLink, Github, CheckCircle, Award, X } from 'lucide-react';

export default function Experience({ experience }) {
  const [activeCert, setActiveCert] = useState(null);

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
            Hands-on research and engineering experience at premiere national research labs and central government ministries.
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
                background: '#ffffff',
                border: '3px solid var(--primary)',
                boxShadow: '0 0 0 4px #f2f6fc'
              }}></div>

              {/* Card */}
              <div className="card" style={{ padding: '32px', background: '#ffffff' }}>
                
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                  gap: '12px',
                  marginBottom: '16px'
                }}>
                  <div>
                    <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--text-heading)', marginBottom: '2px' }}>
                      {exp.role}
                    </h3>
                    <h4 style={{ fontSize: '1.08rem', fontWeight: '700', color: 'var(--primary)' }}>
                      {exp.organization}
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

                {/* Repository & Certificate Links */}
                <div style={{ borderTop: '1px solid #f0f5ff', paddingTop: '16px', display: 'flex', justifyContent: 'flex-end', gap: '10px', flexWrap: 'wrap' }}>
                  {exp.certificate && (
                    <button
                      onClick={() => setActiveCert(exp)}
                      className="btn-primary"
                      style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                    >
                      <Award size={15} /> View Internship Certificate
                    </button>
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

              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Certificate Lightbox Modal */}
      {activeCert && (
        <div className="modal-overlay" onClick={() => setActiveCert(null)}>
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              maxWidth: '800px',
              width: '90%',
              background: '#ffffff',
              borderRadius: 'var(--radius-lg)',
              padding: '24px',
              boxShadow: '0 24px 60px rgba(0,0,0,0.3)'
            }}
          >
            <button
              onClick={() => setActiveCert(null)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: '#f0f5ff',
                border: 'none',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <X size={20} />
            </button>

            <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--text-heading)', marginBottom: '14px' }}>
              {activeCert.organization} — {activeCert.role} Certificate
            </h3>

            <img
              src={activeCert.certificate}
              alt="Internship Certificate"
              style={{
                width: '100%',
                maxHeight: '75vh',
                objectFit: 'contain',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid #e2eaf4'
              }}
            />
          </div>
        </div>
      )}

    </section>
  );
}
