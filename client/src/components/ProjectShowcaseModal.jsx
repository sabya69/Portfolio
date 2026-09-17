import React, { useState, useEffect } from 'react';
import { X, Github, ExternalLink, Image as ImageIcon, Video, Layers } from 'lucide-react';

export default function ProjectShowcaseModal({ project, onClose }) {
  const [activeMediaTab, setActiveMediaTab] = useState('all');
  const [selectedMedia, setSelectedMedia] = useState(null);

  useEffect(() => {
    if (project && project.images && project.images.length > 0) {
      setSelectedMedia(project.images[0]);
    } else {
      setSelectedMedia(null);
    }
  }, [project]);

  if (!project) return null;

  const images = project.images || [];
  const videos = project.videos || [];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="card"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '92%',
          maxWidth: '960px',
          maxHeight: '92vh',
          background: '#ffffff',
          borderRadius: 'var(--radius-lg)',
          boxShadow: '0 24px 60px rgba(24, 33, 53, 0.3)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          position: 'relative'
        }}
      >
        {/* Top Window Navigation Bar */}
        <div style={{
          background: '#f8fbff',
          borderBottom: '1px solid #e2eaf4',
          padding: '18px 28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span className="pill-tag-primary" style={{ fontSize: '0.8rem' }}>
              <Layers size={14} /> {project.category}
            </span>
            <span style={{ fontSize: '0.88rem', color: 'var(--text-dim)', fontWeight: '600' }}>
              Project Showcase Window
            </span>
          </div>

          <button
            onClick={onClose}
            style={{
              background: '#eef2ff',
              border: 'none',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--text-heading)',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = '#e0e7ff'}
            onMouseLeave={(e) => e.currentTarget.style.background = '#eef2ff'}
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div style={{ padding: '28px', overflowY: 'auto', flex: 1 }}>
          
          {/* Project Title & Links Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
            <div>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-heading)', marginBottom: '8px' }}>
                {project.title}
              </h2>
              
              {/* Tech Stack Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      background: '#f0f5ff',
                      border: '1px solid #e2eaf4',
                      color: 'var(--primary)',
                      padding: '4px 12px',
                      borderRadius: '6px',
                      fontSize: '0.82rem',
                      fontWeight: '700',
                      fontFamily: 'var(--font-mono)'
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links Buttons */}
            <div style={{ display: 'flex', gap: '10px' }}>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  style={{ padding: '10px 18px', fontSize: '0.88rem' }}
                >
                  <Github size={16} /> Repository
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ padding: '10px 18px', fontSize: '0.88rem' }}
                >
                  <ExternalLink size={16} /> Live Application
                </a>
              )}
            </div>
          </div>

          {/* Media Showcase Section */}
          <div style={{ marginBottom: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: 'var(--text-heading)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ImageIcon size={18} color="var(--primary)" /> Photos & Video Showcase
              </h3>

              {/* Media Filter Tabs */}
              <div style={{ display: 'flex', gap: '6px' }}>
                <button
                  onClick={() => setActiveMediaTab('all')}
                  className={activeMediaTab === 'all' ? 'pill-tag-primary' : 'pill-tag'}
                  style={{ cursor: 'pointer' }}
                >
                  All Media ({images.length + videos.length})
                </button>
                <button
                  onClick={() => setActiveMediaTab('photos')}
                  className={activeMediaTab === 'photos' ? 'pill-tag-primary' : 'pill-tag'}
                  style={{ cursor: 'pointer' }}
                >
                  <ImageIcon size={13} /> Photos ({images.length})
                </button>
                <button
                  onClick={() => setActiveMediaTab('videos')}
                  className={activeMediaTab === 'videos' ? 'pill-tag-primary' : 'pill-tag'}
                  style={{ cursor: 'pointer' }}
                >
                  <Video size={13} /> Videos ({videos.length})
                </button>
              </div>
            </div>

            {/* Featured Media Main Viewer */}
            {selectedMedia ? (
              <div style={{
                background: '#0d1320',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                border: '1px solid #e2eaf4',
                marginBottom: '16px',
                textAlign: 'center',
                position: 'relative'
              }}>
                {selectedMedia.type === 'video' ? (
                  <div style={{ padding: '20px' }}>
                    <video
                      src={selectedMedia.url}
                      controls
                      autoPlay
                      style={{ maxWidth: '100%', maxHeight: '450px', borderRadius: 'var(--radius-sm)' }}
                    />
                  </div>
                ) : (
                  <img
                    src={selectedMedia.url}
                    alt={selectedMedia.caption || 'Project Showcase Image'}
                    style={{
                      maxWidth: '100%',
                      maxHeight: '480px',
                      objectFit: 'contain',
                      display: 'block',
                      margin: '0 auto'
                    }}
                  />
                )}

                {selectedMedia.caption && (
                  <div style={{
                    background: 'rgba(15, 23, 42, 0.9)',
                    color: '#ffffff',
                    padding: '12px 20px',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    fontFamily: 'var(--font-mono)'
                  }}>
                    {selectedMedia.caption}
                  </div>
                )}
              </div>
            ) : (
              <div style={{
                background: '#f8fbff',
                border: '2px dashed #c7d7f0',
                borderRadius: 'var(--radius-md)',
                padding: '40px 20px',
                textAlign: 'center',
                color: 'var(--text-body)',
                marginBottom: '16px'
              }}>
                <ImageIcon size={32} color="var(--primary)" style={{ marginBottom: '10px' }} />
                <h4 style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--text-heading)', marginBottom: '4px' }}>
                  Media Showcase Ready
                </h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-dim)', maxWidth: '420px', margin: '0 auto' }}>
                  Photos and demonstration videos for this project can be viewed here once provided.
                </p>
              </div>
            )}

            {/* Thumbnail Grid Selector */}
            {images.length > 0 && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '10px' }}>
                {images.map((img, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedMedia(img)}
                    style={{
                      height: '85px',
                      borderRadius: 'var(--radius-sm)',
                      overflow: 'hidden',
                      border: selectedMedia === img ? '3.5px solid var(--primary)' : '1px solid #e2eaf4',
                      cursor: 'pointer',
                      opacity: selectedMedia === img ? 1 : 0.75,
                      transition: 'all 0.2s'
                    }}
                  >
                    <img
                      src={img.url}
                      alt={img.caption}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Key Achievements & Architecture */}
          <div style={{ borderTop: '1px solid #f0f5ff', paddingTop: '24px' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: 'var(--text-heading)', marginBottom: '14px' }}>
              Technical Implementation Details
            </h3>

            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {project.highlights.map((point, idx) => (
                <li
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px',
                    marginBottom: '10px',
                    color: 'var(--text-body)',
                    fontSize: '0.96rem',
                    lineHeight: '1.6'
                  }}
                >
                  <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>
    </div>
  );
}
