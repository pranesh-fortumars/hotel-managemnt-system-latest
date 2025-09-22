import { Router } from 'express';
import prisma from '../lib/prisma.js';

const router = Router();

// GET /api/loyalty/:customerId
router.get('/:customerId', async (req, res) => {
  try {
    const { customerId } = req.params;
    const row = await prisma.loyalty.findUnique({ where: { customerId } });
    res.json({ points: row?.points || 0 });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST /api/loyalty/:customerId/add { amount }
router.post('/:customerId/add', async (req, res) => {
  try {
    const { customerId } = req.params;
    const { amount } = req.body || {};
    const delta = Number(amount) || 0;
    const current = await prisma.loyalty.findUnique({ where: { customerId } });
    const next = (current?.points || 0) + delta;
    const upserted = await prisma.loyalty.upsert({
      where: { customerId },
      update: { points: next },
      create: { customerId, points: next },
    });
    res.json({ points: upserted.points });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST /api/loyalty/:customerId/redeem { subtotal }
router.post('/:customerId/redeem', async (req, res) => {
  try {
    const { customerId } = req.params;
    const { subtotal } = req.body || {};
    const needed = Number(subtotal) || 0;
    const current = await prisma.loyalty.findUnique({ where: { customerId } });
    const available = current?.points || 0;
    const discount = Math.min(available, needed);
    const remaining = available - discount;
    await prisma.loyalty.upsert({
      where: { customerId },
      update: { points: remaining },
      create: { customerId, points: remaining },
    });
    res.json({ discount, remaining });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

export default router;
