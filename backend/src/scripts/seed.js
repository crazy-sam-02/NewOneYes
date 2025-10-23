import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { connectMongo } from '../config/mongo.js';
import User from '../models/User.model.js';
import Trade from '../models/Trade.model.js';
import Student from '../models/Student.model.js';
import Invoice from '../models/Invoice.model.js';
import MonthlyTarget from '../models/MonthlyTarget.model.js';

dotenv.config();

async function seed() {
  await connectMongo();

  console.log('Clearing existing data...');
  await Promise.all([
    User.deleteMany({}),
    Trade.deleteMany({}),
    Student.deleteMany({}),
    Invoice.deleteMany({}),
    MonthlyTarget.deleteMany({}),
  ]);

  console.log('Creating users...');
  const admin = await User.create({
    username: 'admin',
    email: 'admin@example.com',
    name: 'Admin User',
    role: 'admin',
    passwordHash: await bcrypt.hash('admin123', 10),
  });
  const guest = await User.create({
    username: 'guest',
    email: 'guest@example.com',
    name: 'Guest User',
    role: 'guest',
    passwordHash: await bcrypt.hash('guest123', 10),
  });

  console.log('Creating trades...');
  const trades = await Trade.insertMany([
    { name: 'Electrician', code: 'ELEC', duration: '1 Year', capacity: 60, fees: 25000, status: 'Active' },
    { name: 'Fitter', code: 'FIT', duration: '1 Year', capacity: 40, fees: 22000, status: 'Active' },
    { name: 'Welder', code: 'WELD', duration: '1 Year', capacity: 30, fees: 20000, status: 'Active' },
  ]);

  console.log('Creating students...');
  const [elec, fitter] = trades;
  const students = await Student.insertMany([
    { studentId: 'STU001', name: 'Rajesh Kumar', email: 'rajesh@example.com', phone: '9000000001', trade: elec._id, academicYear: '2024-25', enrollmentDate: new Date('2024-01-15'), fees: 25000, feesPaid: 15000 },
    { studentId: 'STU002', name: 'Priya Sharma', email: 'priya@example.com', phone: '9000000002', trade: fitter._id, academicYear: '2024-25', enrollmentDate: new Date('2024-02-10'), fees: 22000, feesPaid: 8000 },
  ]);

  console.log('Creating invoices...');
  const invs = await Invoice.insertMany([
    { invoiceNumber: 'INV-2024-0156', student: students[0]._id, trade: elec._id, academicYear: '2024-25', issueDate: new Date('2024-06-15'), dueDate: new Date('2024-06-30'), amount: 5000, paidAmount: 5000, status: 'Paid' },
    { invoiceNumber: 'INV-2024-0198', student: students[0]._id, trade: elec._id, academicYear: '2024-25', issueDate: new Date('2024-07-15'), dueDate: new Date('2024-07-30'), amount: 5000, paidAmount: 0, status: 'Pending' },
    { invoiceNumber: 'INV-2024-0234', student: students[1]._id, trade: fitter._id, academicYear: '2024-25', issueDate: new Date('2024-08-15'), dueDate: new Date('2024-08-30'), amount: 5000, paidAmount: 0, status: 'Pending' },
  ]);

  console.log('Creating a student user...');
  await User.create({
    username: 'student',
    email: 'student@example.com',
    name: students[0].name,
    role: 'student',
    passwordHash: await bcrypt.hash('student123', 10),
    student: students[0]._id,
  });

  console.log('Creating monthly targets...');
  const targets = Array.from({ length: 12 }, (_, i) => ({ month: i+1, target: 800000 }));
  await MonthlyTarget.insertMany(targets.map(t => ({ year: '2024-25', month: t.month, target: t.target })));

  console.log('Seed completed');
  await mongoose.connection.close();
}

seed().catch(async (err) => {
  console.error(err);
  await mongoose.connection.close();
  process.exit(1);
});
