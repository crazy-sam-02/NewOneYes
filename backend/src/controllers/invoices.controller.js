import Invoice from '../models/Invoice.model.js';
import Student from '../models/Student.model.js';

async function nextInvoiceNumber() {
  const date = new Date();
  const year = date.getFullYear();
  const prefix = `INV-${year}-`;
  const last = await Invoice.find({ invoiceNumber: new RegExp(`^${prefix}`) })
    .sort({ invoiceNumber: -1 })
    .limit(1);
  const lastNum = last.length ? Number(last[0].invoiceNumber.split('-').pop()) : 0;
  return `${prefix}${String(lastNum + 1).padStart(3, '0')}`;
}

export async function listInvoices(req, res, next) {
  try {
    const { q = '', studentId } = req.query;
    const filter = {};
    if (q) filter.invoiceNumber = new RegExp(q, 'i');
    if (studentId) filter.student = studentId;
    const items = await Invoice.find(filter).populate('student').populate('trade').sort({ createdAt: -1 });
    res.json(items);
  } catch (err) { next(err); }
}

export async function getInvoice(req, res, next) {
  try {
    const item = await Invoice.findById(req.params.id).populate('student').populate('trade');
    if (!item) return res.status(404).json({ message: 'Invoice not found' });
    res.json(item);
  } catch (err) { next(err); }
}

export async function createInvoice(req, res, next) {
  try {
    const data = req.body;
    // Basic validation to avoid CastError 500s
    if (!data.student) {
      return res.status(400).json({ message: 'Student is required' });
    }
    const isValidObjectId = /^[a-fA-F0-9]{24}$/.test(String(data.student));
    if (!isValidObjectId) {
      return res.status(400).json({ message: 'Invalid student ObjectId' });
    }
    if (data.trade && !/^[a-fA-F0-9]{24}$/.test(String(data.trade))) {
      return res.status(400).json({ message: 'Invalid trade ObjectId' });
    }
    if (!data.academicYear) {
      return res.status(400).json({ message: 'Academic year is required' });
    }
    if (typeof data.amount !== 'number' || isNaN(data.amount)) {
      return res.status(400).json({ message: 'Amount must be a number' });
    }
    if (!data.invoiceNumber) data.invoiceNumber = await nextInvoiceNumber();
    const item = await Invoice.create(data);
    res.status(201).json(item);
  } catch (err) { next(err); }
}

export async function updateInvoice(req, res, next) {
  try {
    const item = await Invoice.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!item) return res.status(404).json({ message: 'Invoice not found' });
    res.json(item);
  } catch (err) { next(err); }
}

export async function deleteInvoice(req, res, next) {
  try {
    const item = await Invoice.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Invoice not found' });
    res.json({ success: true });
  } catch (err) { next(err); }
}
