import mongoose from 'mongoose';

const monthlyTargetSchema = new mongoose.Schema({
  year: { type: String, required: true }, // e.g., '2024-25'
  month: { type: Number, required: true, min: 1, max: 12 },
  target: { type: Number, required: true },
}, { timestamps: true, indexes: [{ fields: { year: 1, month: 1 }, options: { unique: true } }] });

export default mongoose.model('MonthlyTarget', monthlyTargetSchema);
