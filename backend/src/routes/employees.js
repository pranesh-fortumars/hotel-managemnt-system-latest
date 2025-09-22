import { Router } from 'express';
import prisma from '../lib/prisma.js';

const router = Router();

// GET /api/employees
router.get('/', async (_req, res) => {
  try {
    const employees = await prisma.employee.findMany({ orderBy: { id: 'asc' } });
    res.json(employees);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST /api/employees
router.post('/', async (req, res) => {
  try {
    const { name, role } = req.body || {};
    if (!name || !role) return res.status(400).json({ error: 'name and role are required' });
    const created = await prisma.employee.create({ data: { name, role } });
    res.status(201).json(created);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

export default router;
