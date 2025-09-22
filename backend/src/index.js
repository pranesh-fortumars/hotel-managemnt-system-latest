import express from 'express';
import http from 'http';
import cors from 'cors';
import { Server } from 'socket.io';
import dotenv from 'dotenv';
import ordersRouter from './routes/orders.js';
import employeesRouter from './routes/employees.js';
import shiftsRouter from './routes/shifts.js';
import attendanceRouter from './routes/attendance.js';
import reviewsRouter from './routes/reviews.js';
import loyaltyRouter from './routes/loyalty.js';

dotenv.config();

const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') || [ 'http://localhost:5173' ], credentials: true }));
app.use(express.json({ limit: '1mb' }));

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: process.env.CORS_ORIGIN?.split(',') || [ 'http://localhost:5173' ] } });

io.on('connection', (socket) => {
  console.log('socket connected', socket.id);
});

app.set('io', io);

app.get('/api/health', (req, res) => res.json({ ok: true }));
app.use('/api/orders', ordersRouter);
app.use('/api/employees', employeesRouter);
app.use('/api/shifts', shiftsRouter);
app.use('/api/attendance', attendanceRouter);
app.use('/api/reviews', reviewsRouter);
app.use('/api/loyalty', loyaltyRouter);

const PORT = process.env.PORT || 8080;
server.listen(PORT, () => console.log(`API running on :${PORT}`));
