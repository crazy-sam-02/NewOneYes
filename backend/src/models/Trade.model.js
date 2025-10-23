import mongoose from 'mongoose';

const tradeSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  code: { type: String, required: true, unique: true },
  duration: { type: String, default: '1 Year' },
  capacity: { type: Number, default: 0 },
  enrolled: { type: Number, default: 0 },
  fees: { type: Number, default: 0 },
  status: { type: String, enum: ['Active', 'Inactive'], default: 'Active' },
  description: { type: String }
}, { timestamps: true });

export default mongoose.model('Trade', tradeSchema);
