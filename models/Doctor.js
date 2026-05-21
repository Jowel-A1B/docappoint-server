import mongoose from 'mongoose';

const doctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  specialty: { type: String, required: true },
  image: { type: String },
  experience: { type: String },
  availability: [{ type: String }],
  description: { type: String },
  hospital: { type: String },
  location: { type: String },
  fee: { type: Number },
  rating: { type: Number, default: 4.5 },
}, { timestamps: true });

export default mongoose.model('Doctor', doctorSchema);
