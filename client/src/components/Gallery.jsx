import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Camera } from 'lucide-react';
import { PHOTOS } from '../data/gallery.js';
import './Gallery.css';

const src = (p) => `/assets/gallery/${p.file}`;

export default function Gallery({ onClose }) {
  const [big, setBig] = useState(null);

  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [onClose]);

  return createPortal(
    <div className="modal-overlay gl-overlay" onClick={onClose}>
      <div className="gl-box" role="dialog" aria-modal="true" aria-label="Photo gallery" onClick={(e) => e.stopPropagation()}>
        <div className="gl-head">
          <h2>Gallery</h2>
          <button type="button" className="gl-x" onClick={onClose} aria-label="Close gallery" autoFocus><X size={22} /></button>
        </div>
        <p className="gl-note">{PHOTOS.length ? 'Moments from college, work and life 📸' : 'Photos coming soon 📸'}</p>

        <div className="gl-grid">
          {PHOTOS.length
            ? PHOTOS.map((p) => (
              <figure key={p.file}>
                <button type="button" onClick={() => setBig(p)}><img src={src(p)} alt={p.caption || 'Gallery photo'} loading="lazy" /></button>
                <figcaption>{p.caption}</figcaption>
              </figure>
            ))
            : [1, 2, 3, 4, 5, 6].map((n) => (
              <figure key={n} aria-hidden="true">
                <div className="gl-empty"><Camera size={28} /></div>
                <figcaption>Coming soon</figcaption>
              </figure>
            ))}
        </div>
      </div>
      {big && (
        <button type="button" className="gl-big" aria-label="Close photo" onClick={(e) => { e.stopPropagation(); setBig(null); }}>
          <img src={src(big)} alt={big.caption || 'Gallery photo'} />
        </button>
      )}
    </div>,
    document.body
  );
}
