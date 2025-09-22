import { Router } from 'express';
import prisma from '../lib/prisma.js';

const router = Router();

// GET /api/reviews/:dishId
router.get('/:dishId', async (req, res) => {
  try {
    const dishId = Number(req.params.dishId);
    const reviews = await prisma.review.findMany({ where: { dishId }, orderBy: { createdAt: 'desc' } });
    const average = reviews.length ? (reviews.reduce((s, r) => s + (r.rating || 0), 0) / reviews.length) : 0;
    res.json({ reviews, average });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST /api/reviews/:dishId { rating, comment }
router.post('/:dishId', async (req, res) => {
  try {
    const dishId = Number(req.params.dishId);
    const { rating, comment } = req.body || {};
    if (!rating) return res.status(400).json({ error: 'rating required' });
    const created = await prisma.review.create({ data: { dishId, rating: Number(rating), comment: comment || null } });
    const reviews = await prisma.review.findMany({ where: { dishId } });
    const average = reviews.length ? (reviews.reduce((s, r) => s + (r.rating || 0), 0) / reviews.length) : 0;
    res.status(201).json({ ok: true, review: created, average });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

export default router;
