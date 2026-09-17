import React from 'react';
import { Printer, Download } from 'lucide-react';

export default function ResumeSection({ profile, education, experience, skillCategories }) {
  if (!profile) return null;

  const handlePrint = () => {
    window.open('/assets/sabyasachidasbiswas.pdf', '_blank');
  };

  return (
    <section id="resume">
      <div className="container">
        
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 36px auto' }}>
          <span className="category-badge">CURRICULUM VITAE</span>
          <h2 className="section-title">
            Academic & Professional <span style={{ color: 'var(--primary)' }}>Record</span>
          </h2>
          <p className="section-subtitle">
            Academic qualifications, research positions, technical skills, and software engineering deliverables.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginTop: '16px', flexWrap: 'wrap' }}>
            <button onClick={handlePrint} className="btn-primary">
              <Printer size={17} /> View PDF Resume
            </button>
            <a
              href="/assets/sabyasachidasbiswas.pdf"
              download="SabyasachiDasBiswas_Resume.pdf"
              className="btn-secondary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', textDecoration: 'none' }}
            >
              <Download size={17} /> Download Resume
            </a>
          </div>
        </div>

        {/* Paper Viewport */}
        <div className="card printable-area" style={{ maxWidth: '860px', margin: '0 auto', padding: '48px', background: '#ffffff', boxShadow: 'var(--shadow-card)' }}>
          
          {/* Header */}
          <div style={{ textAlign: 'center', borderBottom: '2px solid var(--primary)', paddingBottom: '20px', marginBottom: '24px' }}>
            <h1 style={{ fontSize: '2.3rem', fontWeight: '800', color: 'var(--text-heading)', letterSpacing: '-0.02em', marginBottom: '6px' }}>
              {profile.name}
            </h1>
            
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '14px',
              fontSize: '0.9rem',
              color: 'var(--text-body)',
              fontFamily: 'var(--font-mono)'
            }}>
              <span>{profile.phone}</span>
              <span>•</span>
              <a href={`mailto:${profile.email}`} style={{ color: 'var(--primary)', textDecoration: 'none' }}>
                {profile.email}
              </a>
              <span>•</span>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', textDecoration: 'none' }}>
                linkedin.com/in/sabyasachi-das-biswas
              </a>
              <span>•</span>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', textDecoration: 'none' }}>
                github.com/sabya69
              </a>
            </div>
            
            <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)', marginTop: '4px' }}>
              {profile.location}
            </div>
          </div>

          {/* Professional Summary */}
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: '800', color: 'var(--primary)', letterSpacing: '0.05em', borderBottom: '1px solid #f0f5ff', paddingBottom: '4px', marginBottom: '10px' }}>
              PROFESSIONAL SUMMARY
            </h3>
            <p style={{ color: 'var(--text-body)', fontSize: '0.96rem', lineHeight: '1.65' }}>
              {profile.summary}
            </p>
          </div>

          {/* Education */}
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: '800', color: 'var(--primary)', letterSpacing: '0.05em', borderBottom: '1px solid #f0f5ff', paddingBottom: '4px', marginBottom: '14px' }}>
              EDUCATION
            </h3>

            {education && education.map((edu, index) => (
              <div key={index} style={{ marginBottom: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontWeight: '700', fontSize: '0.98rem', color: 'var(--text-heading)' }}>
                    {edu.degree} — <span style={{ color: 'var(--text-body)', fontWeight: '500' }}>{edu.institution}</span>
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-dim)' }}>{edu.location}</div>
                </div>
                <div style={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}>
                  <div style={{ color: 'var(--accent-emerald)', fontWeight: '700', fontSize: '0.9rem' }}>{edu.grade}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-dim)' }}>{edu.period}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Technical Skills Table */}
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: '800', color: 'var(--primary)', letterSpacing: '0.05em', borderBottom: '1px solid #f0f5ff', paddingBottom: '4px', marginBottom: '14px' }}>
              TECHNICAL SKILLS
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px' }}>
              {skillCategories && skillCategories.map((cat, idx) => (
                <div key={idx} style={{ background: '#f8fbff', padding: '12px 16px', borderRadius: '8px', border: '1px solid #e2eaf4' }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: '800', color: 'var(--primary)', marginBottom: '2px' }}>
                    {cat.name}:
                  </div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-heading)' }}>
                    {cat.skills.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Internship Experience */}
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: '800', color: 'var(--primary)', letterSpacing: '0.05em', borderBottom: '1px solid #f0f5ff', paddingBottom: '4px', marginBottom: '14px' }}>
              EXPERIENCE
            </h3>

            {experience && experience.map((exp, idx) => (
              <div key={idx} style={{ marginBottom: '18px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', marginBottom: '4px' }}>
                  <div style={{ fontWeight: '700', color: 'var(--text-heading)', fontSize: '0.98rem' }}>
                    {exp.role} — <span style={{ color: 'var(--primary)' }}>{exp.organization}</span>
                  </div>
                  <div style={{ fontSize: '0.85rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)' }}>
                    {exp.period} | {exp.location}
                  </div>
                </div>

                <ul style={{ paddingLeft: '18px', color: 'var(--text-body)', fontSize: '0.92rem', lineHeight: '1.6' }}>
                  {exp.highlights.map((point, pIdx) => (
                    <li key={pIdx} style={{ marginBottom: '3px' }}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
