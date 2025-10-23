import mongoose from 'mongoose';

const feeStructureSchema = new mongoose.Schema({
  trade: { type: mongoose.Schema.Types.ObjectId, ref: 'Trade', required: true },
  academicYear: { type: String, required: true },
  tuitionFee: { type: Number, default: 0 },
  labFee: { type: Number, default: 0 },
  examFee: { type: Number, default: 0 },
  libraryFee: { type: Number, default: 0 },
  otherFees: { type: Number, default: 0 },
  totalFees: { type: Number, default: 0 },
  installments: { type: Number, default: 1 },
  status: { type: String, enum: ['Active', 'Inactive'], default: 'Active' },
  description: { type: String }
}, { timestamps: true });

feeStructureSchema.pre('save', function(next) {
  this.totalFees = (this.tuitionFee||0)+(this.labFee||0)+(this.examFee||0)+(this.libraryFee||0)+(this.otherFees||0);
  next();
});

export default mongoose.model('FeeStructure', feeStructureSchema);
