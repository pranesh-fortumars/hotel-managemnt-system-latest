import { Router } from 'express';
import prisma from '../lib/prisma.js';

const router = Router();

// GET /api/attendance?date=YYYY-MM-DD&employeeId=
router.get('/', async (req, res) => {
  try {
    const { date, employeeId } = req.query;
    const where = {};
    if (employeeId) where.employeeId = Number(employeeId);
    if (date) {
      const d = new Date(date + 'T00:00:00');
      const next = new Date(d); next.setDate(next.getDate() + 1);
      where.date = { gte: d, lt: next };
    }
    const records = await prisma.attendance.findMany({ where, orderBy: { date: 'desc' } });
    res.json(records);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST /api/attendance/:employeeId/clock-in
router.post('/:employeeId/clock-in', async (req, res) => {
  try {
    const employeeId = Number(req.params.employeeId);
    const now = new Date();
    const id = `${employeeId}-${now.getTime()}`;
    const created = await prisma.attendance.create({ data: { id, employeeId, date: now, clockIn: now } });
    res.status(201).json(created);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST /api/attendance/:employeeId/clock-out
router.post('/:employeeId/clock-out', async (req, res) => {
  try {
    const employeeId = Number(req.params.employeeId);
    // find latest open session
    const latest = await prisma.attendance.findFirst({ where: { employeeId, clockOut: null }, orderBy: { date: 'desc' } });
    if (!latest) return res.status(400).json({ error: 'No open session' });
    const updated = await prisma.attendance.update({ where: { id: latest.id }, data: { clockOut: new Date() } });
    res.json(updated);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

export default router;
