import FeeStructure from '../models/FeeStructure.model.js';

export async function listFeeStructures(req, res, next) {
  try {
    const { trade, year } = req.query;
    const filter = {};
    if (trade) filter.trade = trade;
    if (year) filter.academicYear = year;
    const items = await FeeStructure.find(filter).populate('trade').sort({ createdAt: -1 });
    res.json(items);
  } catch (err) { next(err); }
}

export async function getFeeStructure(req, res, next) {
  try {
    const item = await FeeStructure.findById(req.params.id).populate('trade');
    if (!item) return res.status(404).json({ message: 'Fee structure not found' });
    res.json(item);
  } catch (err) { next(err); }
}

export async function createFeeStructure(req, res, next) {
  try {
    const item = await FeeStructure.create(req.body);
    res.status(201).json(item);
  } catch (err) { next(err); }
}

export async function updateFeeStructure(req, res, next) {
  try {
    const item = await FeeStructure.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!item) return res.status(404).json({ message: 'Fee structure not found' });
    res.json(item);
  } catch (err) { next(err); }
}

export async function deleteFeeStructure(req, res, next) {
  try {
    const item = await FeeStructure.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Fee structure not found' });
    res.json({ success: true });
  } catch (err) { next(err); }
}
