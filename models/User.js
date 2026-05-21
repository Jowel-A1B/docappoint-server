import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String },
  photoURL: { type: String, default: '' },
  provider: { type: String, default: 'email' },
}, { timestamps: true });

export default mongoose.model('User', userSchema);

// User model: `provider` marks social login source; password is optional for social users.
