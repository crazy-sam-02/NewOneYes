import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, index: true },
  email: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  role: { type: String, enum: ['admin', 'guest', 'student'], required: true },
  passwordHash: { type: String, required: true },
  status: { type: String, enum: ['active', 'disabled'], default: 'active' },
  lastLogin: { type: Date },
  failedLogins: { type: Number, default: 0 },
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' }
}, { timestamps: true });

export default mongoose.model('User', userSchema);
