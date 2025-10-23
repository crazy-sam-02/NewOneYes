import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.model.js';

function signToken(user) {
  const secret = process.env.JWT_SECRET || 'devsecret';
  return jwt.sign({ id: user._id, role: user.role, name: user.name, username: user.username, studentId: user.student }, secret, { expiresIn: process.env.JWT_EXPIRES_IN || '15m' });
}

export async function login(req, res, next) {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
    user.lastLogin = new Date();
    await user.save();
  const token = signToken(user);
  res.json({ token, user: { id: user._id, username: user.username, role: user.role, name: user.name, studentId: user.student } });
  } catch (err) { next(err); }
}

export async function me(req, res, next) {
  try {
    const user = await User.findById(req.user.id).select('-passwordHash');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) { next(err); }
}

// Simple dev seed to create an admin if none exists
export async function ensureAdmin(req, res, next) {
  try {
    const count = await User.countDocuments({ role: 'admin' });
    if (count === 0) {
      const passwordHash = await bcrypt.hash('admin123', 10);
      await User.create({ username: 'admin', email: 'admin@example.com', name: 'Admin User', role: 'admin', passwordHash });
    }
    res.json({ seeded: true });
  } catch (err) { next(err); }
}

// Session-based: return the user from session
export async function sessionMe(req, res, next) {
  try {
    if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
    res.json(req.user);
  } catch (err) { next(err); }
}

// Session-based logout
export function logout(req, res, next) {
  req.logout(function(err) {
    if (err) return next(err);
    req.session?.destroy(() => {
      res.clearCookie('connect.sid');
      res.json({ success: true });
    });
  });
}
