import { Router } from 'express';
import prisma from '../lib/prisma.js';

const router = Router();

// GET /api/shifts?date=YYYY-MM-DD
router.get('/', async (req, res) => {
  try {
    const { date } = req.query;
    const where = {};
    if (date) {
      const d = new Date(date + 'T00:00:00');
      const next = new Date(d); next.setDate(next.getDate() + 1);
      where.date = { gte: d, lt: next };
    }
    const shifts = await prisma.shift.findMany({ where, orderBy: { date: 'desc' } });
    res.json(shifts);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST /api/shifts
router.post('/', async (req, res) => {
  try {
    const { id, employeeId, date, startTime, endTime, role, status = 'scheduled' } = req.body || {};
    if (!id || !employeeId || !date || !startTime || !endTime || !role) {
      return res.status(400).json({ error: 'id, employeeId, date, startTime, endTime, role are required' });
    }
    const created = await prisma.shift.create({
      data: { id, employeeId: Number(employeeId), date: new Date(date), startTime, endTime, role, status },
    });
    res.status(201).json(created);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// PATCH /api/shifts/:id
router.patch('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body || {};
    if (updates.date) updates.date = new Date(updates.date);
    const updated = await prisma.shift.update({ where: { id }, data: updates });
    res.json(updated);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// DELETE /api/shifts/:id
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.shift.delete({ where: { id } });
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

export default router;
