import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

function todayStr(offsetDays = 0) {
  const d = new Date();
  d.setHours(0,0,0,0);
  d.setDate(d.getDate() + offsetDays);
  return d;
}

async function main() {
  // Wipe existing (development only)
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.attendance.deleteMany();
  await prisma.shift.deleteMany();
  await prisma.employee.deleteMany();
  await prisma.review.deleteMany();
  await prisma.loyalty.deleteMany();

  // Employees
  const employees = await prisma.employee.createMany({ data: [
    { name: 'Elsa', role: 'chef' },
    { name: 'Bhat', role: 'chef' },
    { name: 'Priya', role: 'waiter' },
    { name: 'Rohan', role: 'waiter' },
    { name: 'Siva', role: 'hall' },
    { name: 'Admin', role: 'admin' },
  ]});
  const allEmployees = await prisma.employee.findMany();
  const chefs = allEmployees.filter(e => e.role === 'chef');
  const waiters = allEmployees.filter(e => e.role === 'waiter');

  // Shifts (today)
  await prisma.shift.createMany({ data: [
    { id: 's1', employeeId: waiters[0]?.id || allEmployees[0].id, date: todayStr(), startTime: '10:00', endTime: '18:00', role: 'waiter', status: 'scheduled' },
    { id: 's2', employeeId: waiters[1]?.id || allEmployees[1].id, date: todayStr(), startTime: '14:00', endTime: '22:00', role: 'waiter', status: 'scheduled' },
    { id: 's3', employeeId: chefs[0]?.id || allEmployees[0].id, date: todayStr(), startTime: '10:00', endTime: '18:00', role: 'chef', status: 'in_progress' },
  ]});

  // Attendance (open + closed)
  const now = new Date();
  const earlier = new Date(now.getTime() - 3 * 60 * 60 * 1000);
  await prisma.attendance.create({ data: {
    id: `${waiters[0]?.id || 1}-${earlier.getTime()}`,
    employeeId: waiters[0]?.id || allEmployees[0].id,
    date: todayStr(),
    clockIn: earlier,
    clockOut: null,
  }});
  await prisma.attendance.create({ data: {
    id: `${chefs[0]?.id || 1}-${earlier.getTime() - 86_400_000}`,
    employeeId: chefs[0]?.id || allEmployees[0].id,
    date: todayStr(-1),
    clockIn: new Date(earlier.getTime() - 4 * 60 * 60 * 1000),
    clockOut: new Date(earlier.getTime() - 1 * 60 * 60 * 1000),
  }});

  // Orders + Items
  const o1 = await prisma.order.create({
    data: {
      tableNumber: 5,
      status: 'ready',
      priority: 'VIP',
      customerName: 'John Smith',
      orderTime: new Date(Date.now() - 15 * 60000),
      chefId: chefs[0]?.id,
      items: {
        create: [
          { name: 'Margherita Pizza', quantity: 1, price: 350 },
          { name: 'Caesar Salad', quantity: 1, price: 180 },
        ]
      }
    }, include: { items: true }
  });

  const o2 = await prisma.order.create({
    data: {
      tableNumber: 3,
      status: 'in_progress',
      priority: 'HIGH',
      customerName: 'Sarah Johnson',
      orderTime: new Date(Date.now() - 25 * 60000),
      chefId: chefs[1]?.id,
      items: { create: [{ name: 'Chicken Tikka', quantity: 2, price: 420 }] }
    }, include: { items: true }
  });

  const o3 = await prisma.order.create({
    data: {
      tableNumber: 7,
      status: 'ready',
      priority: 'URGENT',
      customerName: 'Mike Davis',
      orderTime: new Date(Date.now() - 30 * 60000),
      items: { create: [{ name: 'Classic Burger', quantity: 1, price: 180 }, { name: 'French Fries', quantity: 1, price: 90 }] }
    }, include: { items: true }
  });

  const o4 = await prisma.order.create({
    data: {
      tableNumber: 2,
      status: 'queued',
      priority: 'NORMAL',
      customerName: 'Emily Brown',
      orderTime: new Date(Date.now() - 10 * 60000),
      items: { create: [{ name: 'Pasta Carbonara', quantity: 1, price: 250 }] }
    }, include: { items: true }
  });

  // Reviews (for dishIds 1..5)
  await prisma.review.createMany({ data: [
    { dishId: 1, rating: 5, comment: 'Excellent pizza!' },
    { dishId: 2, rating: 4, comment: 'Good burger' },
    { dishId: 3, rating: 3, comment: 'Average pasta' },
    { dishId: 4, rating: 5, comment: 'Amazing tikka' },
    { dishId: 5, rating: 4, comment: 'Brownie was great' },
  ]});

  // Loyalty points for some customers
  await prisma.loyalty.createMany({ data: [
    { customerId: 'table-5', points: 120 },
    { customerId: 'table-3', points: 60 },
    { customerId: 'guest', points: 30 },
  ]});

  console.log('Seed complete');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
}).finally(async () => {
  await prisma.$disconnect();
});
