import express from 'express';
import cors from 'cors';
import session from 'express-session';
import MongoStore from 'connect-mongo';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { connectMongo } from './config/mongo.js';
import mongoose from 'mongoose';
import passport from 'passport';
import { configurePassport } from './config/passport.js';
import authRoutes from './routes/auth.routes.js';
import studentRoutes from './routes/students.routes.js';
import tradeRoutes from './routes/trades.routes.js';
import feeRoutes from './routes/fees.routes.js';
import invoiceRoutes from './routes/invoices.routes.js';
import statsRoutes from './routes/stats.routes.js';
import { errorHandler, notFound } from './middleware/error.js';

dotenv.config();
connectMongo();

const app = express();

// CORS with credentials for cookie-based auth
// Allow multiple dev origins by default (Vite:5173, CRA:3000)
const corsOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173,http://localhost:3000')
  .split(',')
  .map(o => o.trim());
app.use(cors({ origin: corsOrigins, credentials: true }));
app.use(helmet());
app.use(express.json());
app.use(morgan('dev'));
app.use(cookieParser());

// Session middleware using MongoDB store
const sessionSecret = process.env.SESSION_SECRET || 'devsession';
app.use(session({
  secret: sessionSecret,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/oneyes' }),
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: false, // set true if behind HTTPS
    maxAge: 1000 * 60 * 60 * 8, // 8 hours
  }
}));

app.use(passport.initialize());
app.use(passport.session());
configurePassport(passport);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/trades', tradeRoutes);
app.use('/api/fees', feeRoutes);
app.use('/api/invoices', invoiceRoutes);
app.use('/api/stats', statsRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
