import mongoose from 'mongoose';
import Student from '../models/Student.model.js';
import Trade from '../models/Trade.model.js';

export async function listStudents(req, res, next) {
  try {
    const { page = 1, limit = 20, q = '', trade, status, year } = req.query;
    const filter = {};
    if (q) {
      filter.$or = [
        { name: new RegExp(q, 'i') },
        { studentId: new RegExp(q, 'i') },
        { email: new RegExp(q, 'i') },
      ];
    }
    if (trade) {
      // Accept either trade ObjectId or name
      if (mongoose.Types.ObjectId.isValid(trade)) {
        filter.trade = trade;
      } else {
        const tr = await Trade.findOne({ name: new RegExp(`^${trade}$`, 'i') }).select('_id');
        if (tr) filter.trade = tr._id;
        else filter.trade = null; // won't match anything
      }
    }
    if (status) filter.status = status;
    if (year) filter.academicYear = year;
    const skip = (Number(page)-1) * Number(limit);
    const [items, total] = await Promise.all([
      Student.find(filter).populate('trade').sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Student.countDocuments(filter)
    ]);
    res.json({ items, total, page: Number(page), pages: Math.ceil(total/Number(limit)) });
  } catch (err) { next(err); }
}

export async function getStudent(req, res, next) {
  try {
    const item = await Student.findById(req.params.id).populate('trade');
    if (!item) return res.status(404).json({ message: 'Student not found' });
    res.json(item);
  } catch (err) { next(err); }
}

// Self profile (student role)
export async function getSelfStudent(req, res, next) {
  try {
    const selfId = req.user?.studentId || req.user?.student || req.user?.id; // prefer linked student id
    if (!selfId) return res.status(404).json({ message: 'Student profile not linked' });
    const item = await Student.findById(selfId).populate('trade');
    if (!item) return res.status(404).json({ message: 'Student not found' });
    res.json(item);
  } catch (err) { next(err); }
}

export async function createStudent(req, res, next) {
  try {
    const data = { ...req.body };

    // Map trade if provided as name
    if (data.trade) {
      if (mongoose.Types.ObjectId.isValid(data.trade)) {
        // ok
      } else {
        const tr = await Trade.findOne({ name: new RegExp(`^${data.trade}$`, 'i') });
        if (!tr) return res.status(400).json({ message: `Trade not found: ${data.trade}` });
        data.trade = tr._id;
        // If fees not provided, use trade default fees
        if ((data.fees === undefined || data.fees === null) && typeof tr.fees === 'number') {
          data.fees = tr.fees;
        }
      }
    }

    // Autogenerate studentId if missing
    if (!data.studentId) {
      const academicYear = data.academicYear || '';
      const startYear = (academicYear.match(/^\d{4}/)?.[0]) || String(new Date().getFullYear());
      const yy = startYear.slice(-2);
      const prefix = `STU${yy}`; // e.g., STU24
      const seqBase = await Student.countDocuments({ academicYear }) + 1;
      let seq = seqBase;
      let candidate = `${prefix}-${String(seq).padStart(4, '0')}`;
      // ensure uniqueness in rare race conditions
      // try a few times with increment
      for (let i = 0; i < 5; i++) {
        // eslint-disable-next-line no-await-in-loop
        const exists = await Student.exists({ studentId: candidate });
        if (!exists) break;
        seq += 1;
        candidate = `${prefix}-${String(seq).padStart(4, '0')}`;
      }
      data.studentId = candidate;
    }

    const created = await Student.create(data);
    const item = await created.populate('trade');
    res.status(201).json(item);
  } catch (err) { next(err); }
}

export async function updateStudent(req, res, next) {
  try {
    const update = { ...req.body };
    if (update.trade) {
      if (mongoose.Types.ObjectId.isValid(update.trade)) {
        // ok
      } else {
        const tr = await Trade.findOne({ name: new RegExp(`^${update.trade}$`, 'i') }).select('_id');
        if (!tr) return res.status(400).json({ message: `Trade not found: ${update.trade}` });
        update.trade = tr._id;
      }
    }
    const item = await Student.findByIdAndUpdate(req.params.id, update, { new: true }).populate('trade');
    if (!item) return res.status(404).json({ message: 'Student not found' });
    res.json(item);
  } catch (err) { next(err); }
}

// Self update: restrict fields and target to own student id
export async function updateSelfStudent(req, res, next) {
  try {
    const selfId = req.user?.studentId || req.user?.student;
    if (!selfId) return res.status(400).json({ message: 'Profile not linked to a student' });
    const allowed = ['name','email','phone','address','dateOfBirth','guardian','guardianPhone'];
    const update = {};
    for (const key of allowed) {
      if (Object.prototype.hasOwnProperty.call(req.body, key)) update[key] = req.body[key];
    }
    const item = await Student.findByIdAndUpdate(selfId, update, { new: true }).populate('trade');
    if (!item) return res.status(404).json({ message: 'Student not found' });
    res.json(item);
  } catch (err) { next(err); }
}

export async function deleteStudent(req, res, next) {
  try {
    const item = await Student.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Student not found' });
    res.json({ success: true });
  } catch (err) { next(err); }
}
