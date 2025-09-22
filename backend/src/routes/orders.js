import { Router } from 'express';
import prisma from '../lib/prisma.js';

const router = Router();

// GET /api/orders?status=
router.get('/', async (req, res) => {
  try {
    const where = {};
    if (req.query.status) where.status = String(req.query.status);
    const orders = await prisma.order.findMany({
      where,
      include: { items: true },
      orderBy: { id: 'desc' },
    });
    res.json(orders);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// GET /api/orders/:id
router.get('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const order = await prisma.order.findUnique({ where: { id }, include: { items: true } });
    if (!order) return res.status(404).json({ error: 'Not found' });
    res.json(order);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST /api/orders
router.post('/', async (req, res) => {
  try {
    const { tableNumber, items = [], priority = 'NORMAL', status = 'queued', customerName = 'Guest', orderTime } = req.body || {};
    const created = await prisma.order.create({
      data: {
        tableNumber: Number(tableNumber) || 0,
        priority,
        status,
        customerName,
        orderTime: orderTime ? new Date(orderTime) : new Date(),
        items: { create: items.map((it) => ({ name: it.name, quantity: Number(it.quantity) || 1, price: Number(it.price) || 0 })) },
      },
      include: { items: true },
    });

    res.status(201).json(created);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// PATCH /api/orders/:id/status { status }
router.patch('/:id/status', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { status } = req.body || {};
    const updated = await prisma.order.update({ where: { id }, data: { status } });

    // emit real-time update if socket available
    const io = req.app.get('io');
    if (io) io.emit('orders:update', { id: updated.id, tableNumber: updated.tableNumber, status: updated.status, priority: updated.priority, at: Date.now() });

    res.json(updated);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// PATCH /api/orders/:id/priority { priority }
router.patch('/:id/priority', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { priority } = req.body || {};
    const updated = await prisma.order.update({ where: { id }, data: { priority } });

    const io = req.app.get('io');
    if (io) io.emit('orders:update', { id: updated.id, tableNumber: updated.tableNumber, status: updated.status, priority: updated.priority, at: Date.now() });

    res.json(updated);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

export default router;
