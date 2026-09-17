import React, { useState } from 'react';
import { X, Plus, Check, AlertCircle } from 'lucide-react';

export default function AddProjectModal({ isOpen, onClose, onProjectAdded }) {
  const [formData, setFormData] = useState({
    title: '',
    category: 'Full Stack / Web',
    techStack: '',
    github: '',
    live: '',
    highlights: '',
    featured: false
  });
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title) return;

    setLoading(true);
    setStatusMsg(null);

    try {
      const payload = {
        title: formData.title,
        category: formData.category,
        techStack: formData.techStack.split(',').map((s) => s.trim()).filter(Boolean),
        github: formData.github,
        live: formData.live,
        highlights: formData.highlights.split('\n').map((h) => h.trim()).filter(Boolean),
        featured: formData.featured
      };

      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (res.ok) {
        setStatusMsg({ type: 'success', text: data.message || 'Project published successfully!' });
        setTimeout(() => {
          onProjectAdded();
          onClose();
          setFormData({
            title: '',
            category: 'Full Stack / Web',
            techStack: '',
            github: '',
            live: '',
            highlights: '',
            featured: false
          });
          setStatusMsg(null);
        }, 1200);
      } else {
        setStatusMsg({ type: 'error', text: data.message || 'Failed to add project.' });
      }
    } catch (err) {
      setStatusMsg({ type: 'error', text: 'Error connecting to backend API.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="card" style={{ width: '100%', maxWidth: '560px', padding: '32px', position: 'relative', background: '#ffffff', maxHeight: '90vh', overflowY: 'auto' }}>
        
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'none',
            border: 'none',
            color: '#64748b',
            cursor: 'pointer'
          }}
        >
          <X size={20} />
        </button>

        <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#0f172a', marginBottom: '6px' }}>
          Add New Project
        </h3>
        <p style={{ fontSize: '0.86rem', color: '#64748b', marginBottom: '20px' }}>
          Publish a new software deliverable directly to your Express & MongoDB backend API.
        </p>

        {statusMsg && (
          <div style={{
            padding: '10px 14px',
            borderRadius: 'var(--radius-sm)',
            marginBottom: '18px',
            background: statusMsg.type === 'success' ? '#ecfdf5' : '#fff1f2',
            border: `1px solid ${statusMsg.type === 'success' ? '#10b981' : '#e11d48'}`,
            color: statusMsg.type === 'success' ? '#047857' : '#be123c',
            fontSize: '0.88rem',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            {statusMsg.type === 'success' ? <Check size={16} /> : <AlertCircle size={16} />}
            <span>{statusMsg.text}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          
          <div className="form-group">
            <label className="form-label">Project Title *</label>
            <input
              type="text"
              name="title"
              required
              placeholder="e.g. Autonomous Vision Rover"
              className="form-input"
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
            <div className="form-group">
              <label className="form-label">Category *</label>
              <select
                name="category"
                className="form-select"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="Full Stack / Web">Full Stack / Web</option>
                <option value="AI/ML & Computer Vision">AI/ML & Computer Vision</option>
                <option value="Systems & Data">Systems & Data</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Tech Stack (comma separated)</label>
              <input
                type="text"
                name="techStack"
                placeholder="React, Express, MongoDB"
                className="form-input"
                value={formData.techStack}
                onChange={handleChange}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
            <div className="form-group">
              <label className="form-label">GitHub Repository URL</label>
              <input
                type="url"
                name="github"
                placeholder="https://github.com/sabya69/..."
                className="form-input"
                value={formData.github}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Live Demo URL</label>
              <input
                type="url"
                name="live"
                placeholder="https://my-app.vercel.app"
                className="form-input"
                value={formData.live}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Project Highlights (one per line)</label>
            <textarea
              name="highlights"
              rows={3}
              placeholder="• Architected microservices with Express.js&#10;• Implemented high throughput WebSocket streaming"
              className="form-textarea"
              value={formData.highlights}
              onChange={handleChange}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
            <input
              type="checkbox"
              id="featured"
              name="featured"
              checked={formData.featured}
              onChange={handleChange}
              style={{ accentColor: 'var(--primary)', width: '16px', height: '16px' }}
            />
            <label htmlFor="featured" style={{ fontSize: '0.88rem', color: '#334155', cursor: 'pointer' }}>
              Mark as Featured Project
            </label>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? 'Submitting...' : 'Publish Project'}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
