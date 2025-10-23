import Trade from '../models/Trade.model.js';

export async function listTrades(req, res, next) {
  try {
    const { q = '' } = req.query;
    const filter = q ? { $or: [{ name: new RegExp(q,'i') }, { code: new RegExp(q,'i') }] } : {};
    const items = await Trade.find(filter).sort({ name: 1 });
    res.json(items);
  } catch (err) { next(err); }
}

export async function getTrade(req, res, next) {
  try {
    const item = await Trade.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Trade not found' });
    res.json(item);
  } catch (err) { next(err); }
}

export async function createTrade(req, res, next) {
  try {
    const item = await Trade.create(req.body);
    res.status(201).json(item);
  } catch (err) { next(err); }
}

export async function updateTrade(req, res, next) {
  try {
    const item = await Trade.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!item) return res.status(404).json({ message: 'Trade not found' });
    res.json(item);
  } catch (err) { next(err); }
}

export async function deleteTrade(req, res, next) {
  try {
    const item = await Trade.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Trade not found' });
    res.json({ success: true });
  } catch (err) { next(err); }
}
