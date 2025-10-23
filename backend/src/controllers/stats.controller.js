import Student from '../models/Student.model.js';
import Trade from '../models/Trade.model.js';
import Invoice from '../models/Invoice.model.js';
import MonthlyTarget from '../models/MonthlyTarget.model.js';

export async function adminStats(req, res, next) {
  try {
    const [totalStudents, activeTrades, invoicesThisMonth, feesToday] = await Promise.all([
      Student.countDocuments(),
      Trade.countDocuments({ status: 'Active' }),
      Invoice.countDocuments({
        issueDate: { $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1) }
      }),
      Invoice.aggregate([
        { $match: { updatedAt: { $gte: new Date(new Date().toDateString()) } } },
        { $group: { _id: null, total: { $sum: '$paidAmount' } } }
      ]).then(r => (r[0]?.total || 0))
    ]);

    res.json({ totalStudents, activeTrades, invoicesThisMonth, feesToday });
  } catch (err) { next(err); }
}

export async function studentStats(req, res, next) {
  try {
    const studentId = req.params.id;
    const [invoices, student] = await Promise.all([
      Invoice.find({ student: studentId }),
      Student.findById(studentId).populate('trade', 'name code')
    ]);
    const totalFees = invoices.reduce((s, i) => s + i.amount, 0);
    const paidFees = invoices.reduce((s, i) => s + i.paidAmount, 0);
    res.json({ totalFees, paidFees, pendingFees: totalFees - paidFees, student });
  } catch (err) { next(err); }
}

export async function guestStats(req, res, next) {
  try {
    const [totalStudents, activeTrades, invoicesThisMonth, feesToday] = await Promise.all([
      Student.countDocuments(),
      Trade.countDocuments({ status: 'Active' }),
      Invoice.countDocuments({
        issueDate: { $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1) }
      }),
      Invoice.aggregate([
        { $match: { updatedAt: { $gte: new Date(new Date().toDateString()) } } },
        { $group: { _id: null, total: { $sum: '$paidAmount' } } }
      ]).then(r => (r[0]?.total || 0))
    ]);

    res.json({ totalStudents, activeTrades, invoicesThisMonth, feesToday });
  } catch (err) { next(err); }
}

// Sum invoice amounts by trade (for pie chart)
export async function revenueByTrade(req, res, next) {
  try {
    const data = await Invoice.aggregate([
      { $group: { _id: '$trade', totalAmount: { $sum: '$amount' } } },
      { $lookup: { from: 'trades', localField: '_id', foreignField: '_id', as: 'trade' } },
      { $unwind: { path: '$trade', preserveNullAndEmptyArrays: true } },
      { $project: { name: { $ifNull: ['$trade.name', 'Unassigned'] }, value: '$totalAmount' } }
    ]);
    res.json(data);
  } catch (err) { next(err); }
}

// Count student enrollments by month (current year)
export async function studentEnrollmentTrend(req, res, next) {
  try {
    const start = new Date(new Date().getFullYear(), 0, 1);
    const end = new Date(new Date().getFullYear() + 1, 0, 1);
    const monthly = await Student.aggregate([
      { $match: { createdAt: { $gte: start, $lt: end } } },
      { $group: { _id: { $month: '$createdAt' }, students: { $sum: 1 } } },
      { $project: { month: '$_id', students: 1, _id: 0 } },
      { $sort: { month: 1 } }
    ]);
    // Map to Jan..Dec structure
    const labels = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const map = new Map(monthly.map(m => [m.month, m.students]));
    const result = labels.map((label, idx) => ({ month: label, students: map.get(idx+1) || 0 }));
    res.json(result);
  } catch (err) { next(err); }
}

// Enrollment trend with trade included (for reports)
export async function enrollmentTrendWithTrade(req, res, next) {
  try {
    const start = new Date(new Date().getFullYear(), 0, 1);
    const end = new Date(new Date().getFullYear() + 1, 0, 1);
    const data = await Student.aggregate([
      { $match: { createdAt: { $gte: start, $lt: end } } },
      { $lookup: { from: 'trades', localField: 'trade', foreignField: '_id', as: 'trade' } },
      { $unwind: { path: '$trade', preserveNullAndEmptyArrays: true } },
      { $group: { _id: { m: { $month: '$createdAt' }, trade: '$trade.name' }, students: { $sum: 1 } } },
      { $project: { month: '$_id.m', trade: '$_id.trade', students: 1, _id: 0 } },
      { $sort: { month: 1 } }
    ]);
    const labels = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const result = data.map(d => ({ month: labels[d.month-1], trade: d.trade || 'Unassigned', students: d.students }));
    res.json(result);
  } catch (err) { next(err); }
}

// Revenue vs target per month
export async function revenueVsTarget(req, res, next) {
  try {
    const start = new Date(new Date().getFullYear(), 0, 1);
    const end = new Date(new Date().getFullYear() + 1, 0, 1);
    const revenue = await Invoice.aggregate([
      { $match: { issueDate: { $gte: start, $lt: end } } },
      { $group: { _id: { $month: '$issueDate' }, revenue: { $sum: '$paidAmount' } } },
      { $project: { month: '$_id', revenue: 1, _id: 0 } },
      { $sort: { month: 1 } }
    ]);
    const targets = await MonthlyTarget.find();
    const tmap = new Map(targets.map(t => [t.month, t.target]));
    const labels = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const rmap = new Map(revenue.map(r => [r.month, r.revenue]));
    const merged = labels.map((label, idx) => ({ month: label, revenue: rmap.get(idx+1) || 0, target: tmap.get(idx+1) || 0 }));
    res.json(merged);
  } catch (err) { next(err); }
}

// Trade distribution by student count
export async function tradeDistribution(req, res, next) {
  try {
    const data = await Student.aggregate([
      { $lookup: { from: 'trades', localField: 'trade', foreignField: '_id', as: 'trade' } },
      { $unwind: { path: '$trade', preserveNullAndEmptyArrays: true } },
      { $group: { _id: '$trade.name', students: { $sum: 1 } } },
      { $project: { name: '$_id', students: 1, _id: 0 } },
      { $sort: { students: -1 } }
    ]);
    const total = data.reduce((s, d) => s + d.students, 0) || 1;
    res.json(data.map(d => ({ name: d.name || 'Unassigned', students: d.students, value: Math.round((d.students / total) * 100) })));
  } catch (err) { next(err); }
}

// Fee collection by trade (collected vs pending)
export async function feeCollectionByTrade(req, res, next) {
  try {
    const amounts = await Invoice.aggregate([
      { $lookup: { from: 'trades', localField: 'trade', foreignField: '_id', as: 'trade' } },
      { $unwind: { path: '$trade', preserveNullAndEmptyArrays: true } },
      { $group: { _id: '$trade.name', collected: { $sum: '$paidAmount' }, total: { $sum: '$amount' } } },
      { $project: { trade: '$_id', collected: 1, pending: { $subtract: ['$total', '$collected'] }, _id: 0 } },
      { $sort: { trade: 1 } }
    ]);
    res.json(amounts);
  } catch (err) { next(err); }
}
