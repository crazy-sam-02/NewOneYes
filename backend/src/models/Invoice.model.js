import mongoose from 'mongoose';

const invoiceSchema = new mongoose.Schema({
  invoiceNumber: { type: String, required: true, unique: true, index: true },
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  trade: { type: mongoose.Schema.Types.ObjectId, ref: 'Trade' },
  academicYear: { type: String, required: true },
  issueDate: { type: Date, default: Date.now },
  dueDate: { type: Date },
  amount: { type: Number, required: true },
  paidAmount: { type: Number, default: 0 },
  status: { type: String, enum: ['Paid', 'Pending', 'Overdue', 'Partial'], default: 'Pending' },
  paymentMethod: { type: String },
  description: { type: String }
}, { timestamps: true });

export default mongoose.model('Invoice', invoiceSchema);
