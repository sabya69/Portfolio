import React, { useState } from 'react';
import { Code, Server, Database, Brain, Terminal, Wrench, Check } from 'lucide-react';

export default function Skills({ skillCategories }) {
  const [activeCategory, setActiveCategory] = useState(0);

  if (!skillCategories || skillCategories.length === 0) return null;

  const categoryIcons = [
    <Code size={17} />,
    <Server size={17} />,
    <Database size={17} />,
    <Brain size={17} />,
    <Terminal size={17} />,
    <Wrench size={17} />
  ];

  return (
    <section id="skills" style={{ background: '#ffffff', borderTop: '1px solid #e2eaf4', borderBottom: '1px solid #e2eaf4' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 36px auto' }}>
          <span className="category-badge">TECHNICAL ARSENAL</span>
          <h2 className="section-title">
            Skills & <span style={{ color: 'var(--primary)' }}>Capabilities</span>
          </h2>
          <p className="section-subtitle">
            Core programming languages, web technologies, computer vision frameworks, and Linux systems tooling.
          </p>
        </div>

        {/* Category Tabs */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '8px',
          flexWrap: 'wrap',
          marginBottom: '32px'
        }}>
          {skillCategories.map((cat, idx) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(idx)}
              style={{
                background: activeCategory === idx ? 'var(--primary)' : '#ffffff',
                border: activeCategory === idx ? '1px solid var(--primary)' : '1px solid #e2eaf4',
                color: activeCategory === idx ? '#ffffff' : '#5e6e82',
                padding: '10px 20px',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
                fontWeight: '700',
                fontSize: '0.9rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: activeCategory === idx ? '0 6px 16px rgba(82, 113, 255, 0.3)' : 'var(--shadow-sm)',
                transition: 'all 0.2s ease'
              }}
            >
              {categoryIcons[idx % categoryIcons.length]}
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="card" style={{ padding: '32px', background: '#ffffff' }}>
          <h3 style={{
            fontSize: '1.2rem',
            fontWeight: '800',
            marginBottom: '20px',
            color: 'var(--text-heading)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <span style={{ color: 'var(--primary)' }}>•</span> {skillCategories[activeCategory].name}
          </h3>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: '14px'
          }}>
            {skillCategories[activeCategory].skills.map((skill) => (
              <div
                key={skill}
                style={{
                  background: '#f8fbff',
                  border: '1px solid #e2eaf4',
                  borderRadius: 'var(--radius-md)',
                  padding: '14px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--primary)';
                  e.currentTarget.style.background = '#ffffff';
                  e.currentTarget.style.boxShadow = '0 6px 16px rgba(82, 113, 255, 0.12)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#e2eaf4';
                  e.currentTarget.style.background = '#f8fbff';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <Check size={16} color="var(--accent-emerald)" />
                <span style={{ fontWeight: '700', fontSize: '0.94rem', color: 'var(--text-heading)' }}>
                  {skill}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
