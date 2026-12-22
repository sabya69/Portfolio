import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Upload, Trash2 } from 'lucide-react';
import './Gallery.css';

// Shrinks a photo in the browser so uploads stay small and fast.
async function toJpeg(file) {
  const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * k);
  c.height = Math.round(bmp.height * k);
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.82);
}

export default function Gallery({ onClose }) {
  const [photos, setPhotos] = useState(null);
  const [big, setBig] = useState(null);
  const [owner, setOwner] = useState(false);
  const [password, setPassword] = useState('');
  const [caption, setCaption] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const call = async (url, options) => {
    const res = await fetch(url, options);
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(body.message || 'Could not reach the gallery.');
    return body;
  };
  const load = () => call('/api/gallery')
    .then((b) => setPhotos(b.data || []))
    .catch((e) => { setPhotos([]); setMsg(e.message); });

  useEffect(() => {
    load();
    const esc = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, []);

  const upload = async (e) => {
    const files = [...e.target.files];
    e.target.value = '';
    if (!password) return setMsg('Enter your password first.');
    setBusy(true);
    try {
      for (const [i, file] of files.entries()) {
        setMsg(`Uploading ${i + 1} of ${files.length}…`);
        await call('/api/gallery', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-admin-password': password },
          body: JSON.stringify({ image: await toJpeg(file), caption }),
        });
      }
      setMsg('Uploaded.');
      setCaption('');
      await load();
    } catch (err) { setMsg(err.message); }
    setBusy(false);
  };

  const remove = async (id) => {
    if (!password) return setMsg('Enter your password first.');
    try {
      await call(`/api/gallery/${id}`, { method: 'DELETE', headers: { 'x-admin-password': password } });
      setMsg('Deleted.');
      await load();
    } catch (err) { setMsg(err.message); }
  };

  return createPortal(
    <div className="modal-overlay gl-overlay" onClick={onClose}>
      <div className="gl-box" role="dialog" aria-modal="true" aria-label="Photo gallery" onClick={(e) => e.stopPropagation()}>
        <div className="gl-head">
          <h2>Gallery</h2>
          <button type="button" className="btn-secondary" onClick={() => setOwner(!owner)}><Upload size={15} /> Add photos</button>
          <button type="button" className="gl-x" onClick={onClose} aria-label="Close gallery" autoFocus><X size={22} /></button>
        </div>

        {owner && (
          <div className="gl-form">
            <input className="form-input" type="password" placeholder="Owner password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <input className="form-input" placeholder="Caption (optional)" maxLength={140} value={caption} onChange={(e) => setCaption(e.target.value)} />
            <input type="file" accept="image/*" multiple disabled={busy} onChange={upload} aria-label="Choose photos" />
          </div>
        )}
        <p className="gl-msg" role="status">{msg}</p>

        {photos === null && <p>Loading photos…</p>}
        {photos?.length === 0 && <p>No photos yet.</p>}
        <div className="gl-grid">
          {photos?.map((p) => (
            <figure key={p.id}>
              <button type="button" onClick={() => setBig(p)}><img src={`/api/gallery/${p.id}`} alt={p.caption || 'Gallery photo'} loading="lazy" /></button>
              {p.caption && <figcaption>{p.caption}</figcaption>}
              {owner && <button type="button" className="gl-del" onClick={() => remove(p.id)} aria-label="Delete photo"><Trash2 size={15} /></button>}
            </figure>
          ))}
        </div>
      </div>
      {big && (
        <button type="button" className="gl-big" aria-label="Close photo" onClick={(e) => { e.stopPropagation(); setBig(null); }}>
          <img src={`/api/gallery/${big.id}`} alt={big.caption || 'Gallery photo'} />
        </button>
      )}
    </div>,
    document.body
  );
}
