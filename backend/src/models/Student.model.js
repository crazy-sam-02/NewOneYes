import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  studentId: { type: String, required: true, unique: true, index: true },
  name: { type: String, required: true },
  email: { type: String },
  phone: { type: String },
  trade: { type: mongoose.Schema.Types.ObjectId, ref: 'Trade' },
  academicYear: { type: String, required: true },
  enrollmentDate: { type: Date, default: Date.now },
  status: { type: String, enum: ['Active', 'Graduated', 'Suspended'], default: 'Active' },
  address: { type: String },
  dateOfBirth: { type: Date },
  guardian: { type: String },
  guardianPhone: { type: String },
  fees: { type: Number, default: 0 },
  feesPaid: { type: Number, default: 0 },
  photoUrl: { type: String }
}, { timestamps: true });

export default mongoose.model('Student', studentSchema);
