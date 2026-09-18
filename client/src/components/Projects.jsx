import React, { useState } from 'react';
import { Github, ExternalLink, Search, Layers, Image as ImageIcon, Maximize2, Play } from 'lucide-react';
import ProjectShowcaseModal from './ProjectShowcaseModal.jsx';

export default function Projects({ projects }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProjectShowcase, setActiveProjectShowcase] = useState(null);

  const categories = ['All', 'Full Stack / Web', 'AI/ML & Computer Vision', 'Systems & Data'];

  const filteredProjects = projects.filter((proj) => {
    const matchesCategory = selectedCategory === 'All' || proj.category === selectedCategory;
    const matchesSearch =
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.techStack.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      proj.highlights.some((h) => h.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" style={{ background: '#ffffff', borderTop: '1px solid #e2eaf4', borderBottom: '1px solid #e2eaf4' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 36px auto' }}>
          <span className="category-badge">SOFTWARE DELIVERABLES</span>
          <h2 className="section-title">
            Featured <span style={{ color: 'var(--primary)' }}>Projects</span>
          </h2>
          <p className="section-subtitle">
            Click on any project to open its dedicated Showcase Window featuring photos, video demonstrations, and technical details.
          </p>
        </div>

        {/* Filter Bar & Search */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
          flexWrap: 'wrap',
          marginBottom: '32px'
        }}>
          
          {/* Category Filter Pills */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  background: selectedCategory === cat ? 'var(--primary)' : '#ffffff',
                  color: selectedCategory === cat ? '#ffffff' : '#5e6e82',
                  border: selectedCategory === cat ? '1px solid var(--primary)' : '1px solid #e2eaf4',
                  fontWeight: '700',
                  fontSize: '0.88rem',
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-md)',
                  cursor: 'pointer',
                  boxShadow: selectedCategory === cat ? '0 6px 16px rgba(82, 113, 255, 0.3)' : 'var(--shadow-sm)',
                  transition: 'all 0.2s ease'
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div style={{ position: 'relative' }}>
            <Search size={16} color="var(--primary)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              placeholder="Search tech or title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                background: '#ffffff',
                border: '1px solid #e2eaf4',
                borderRadius: 'var(--radius-md)',
                padding: '8px 12px 8px 36px',
                color: 'var(--text-heading)',
                fontSize: '0.88rem',
                outline: 'none',
                width: '220px'
              }}
            />
          </div>

        </div>

        {/* Projects Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '28px' }}>
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="card"
              style={{
                padding: '28px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                background: '#ffffff',
                cursor: 'pointer',
                position: 'relative'
              }}
              onClick={() => setActiveProjectShowcase(project)}
            >
              
              <div>
                {/* Header Category Pill */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                  <span className="pill-tag-primary" style={{ fontSize: '0.78rem' }}>
                    <Layers size={13} /> {project.category}
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveProjectShowcase(project);
                    }}
                    className="pill-tag"
                    style={{ fontSize: '0.75rem', color: 'var(--primary)', cursor: 'pointer' }}
                  >
                    <Maximize2 size={13} /> View Showcase
                  </button>
                </div>

                <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--text-heading)', marginBottom: '12px' }}>
                  {project.title}
                </h3>

                {/* Thumbnail Preview Card Image */}
                {project.images && project.images.length > 0 && (
                  <div style={{
                    height: '150px',
                    borderRadius: 'var(--radius-sm)',
                    overflow: 'hidden',
                    marginBottom: '16px',
                    border: '1px solid #e2eaf4',
                    position: 'relative'
                  }}>
                    <img
                      src={project.images[0].url}
                      alt={project.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div style={{
                      position: 'absolute',
                      bottom: '8px',
                      right: '8px',
                      background: 'rgba(15, 23, 42, 0.85)',
                      color: '#ffffff',
                      fontSize: '0.75rem',
                      fontWeight: '700',
                      padding: '4px 10px',
                      borderRadius: '999px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      <ImageIcon size={12} /> {project.images.length} Photos & Videos
                    </div>
                  </div>
                )}

                {/* Highlights */}
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px 0' }}>
                  {project.highlights.map((point, hIdx) => (
                    <li
                      key={hIdx}
                      style={{
                        fontSize: '0.92rem',
                        color: 'var(--text-body)',
                        marginBottom: '8px',
                        lineHeight: '1.55',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px'
                      }}
                    >
                      <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                {/* Tech Stack Pills */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        background: '#f0f5ff',
                        border: '1px solid #e2eaf4',
                        color: 'var(--primary)',
                        padding: '4px 10px',
                        borderRadius: '6px',
                        fontSize: '0.8rem',
                        fontWeight: '600',
                        fontFamily: 'var(--font-mono)'
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Footer Action Links */}
                <div style={{ display: 'flex', gap: '10px', borderTop: '1px solid #f0f5ff', paddingTop: '16px' }} onClick={(e) => e.stopPropagation()}>
                  <button
                    onClick={() => setActiveProjectShowcase(project)}
                    className="btn-primary"
                    style={{ flex: 1, padding: '8px 14px', fontSize: '0.85rem', justifyContent: 'center' }}
                  >
                    <Maximize2 size={15} /> Showcase Window
                  </button>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                      style={{ padding: '8px 14px', fontSize: '0.85rem' }}
                    >
                      <Github size={15} /> Code
                    </a>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Project Showcase Modal Window */}
      {activeProjectShowcase && (
        <ProjectShowcaseModal
          project={activeProjectShowcase}
          onClose={() => setActiveProjectShowcase(null)}
        />
      )}

    </section>
  );
}
