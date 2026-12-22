// Photo gallery: anyone can view, only the owner (ADMIN_PASSWORD) can upload or delete.
const express = require('express');
const mongoose = require('mongoose');
const crypto = require('crypto');
const rateLimit = require('express-rate-limit');

const Photo = mongoose.models.Photo || mongoose.model('Photo', new mongoose.Schema({
  caption: { type: String, maxlength: 140 },
  data: Buffer,
  createdAt: { type: Date, default: Date.now },
}));

const router = express.Router();
const writeLimit = rateLimit({ windowMs: 15 * 60 * 1000, max: 30, message: { message: 'Too many attempts. Try again in 15 minutes.' } });
const hash = (s) => crypto.createHash('sha256').update(String(s)).digest();

function ownerOnly(req, res, next) {
  const secret = process.env.ADMIN_PASSWORD;
  if (!secret) return res.status(503).json({ message: 'Uploads are off: set ADMIN_PASSWORD on the server.' });
  if (!crypto.timingSafeEqual(hash(req.get('x-admin-password') || ''), hash(secret))) {
    return res.status(401).json({ message: 'Wrong password.' });
  }
  next();
}
const handle = (fn) => (req, res) => fn(req, res).catch((err) => {
  console.error('Gallery error:', err.message);
  res.status(500).json({ message: 'The gallery database is not reachable.' });
});

router.get('/', handle(async (req, res) => {
  const list = await Photo.find({}, 'caption createdAt').sort({ createdAt: -1 }).limit(200).lean();
  res.json({ data: list.map((p) => ({ id: String(p._id), caption: p.caption })) });
}));

router.get('/:id', handle(async (req, res) => {
  const p = mongoose.isValidObjectId(req.params.id) && await Photo.findById(req.params.id);
  if (!p) return res.status(404).end();
  res.set({ 'Content-Type': 'image/jpeg', 'Cache-Control': 'public, max-age=86400', 'X-Content-Type-Options': 'nosniff' }).send(p.data);
}));

// password is checked before the large body is read
router.post('/', writeLimit, ownerOnly, express.json({ limit: '4mb' }), handle(async (req, res) => {
  const data = Buffer.from(String(req.body.image || '').replace(/^data:image\/jpeg;base64,/, ''), 'base64');
  if (data[0] !== 0xff || data[1] !== 0xd8) return res.status(400).json({ message: 'That file is not a JPEG image.' });
  const p = await Photo.create({ data, caption: String(req.body.caption || '').slice(0, 140) });
  res.status(201).json({ id: String(p._id) });
}));

router.delete('/:id', writeLimit, ownerOnly, handle(async (req, res) => {
  if (mongoose.isValidObjectId(req.params.id)) await Photo.findByIdAndDelete(req.params.id);
  res.json({});
}));

module.exports = router;
