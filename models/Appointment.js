import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
  userEmail: { type: String, required: true },
  doctorId: { type: String },
  doctorName: { type: String, required: true },
  doctorSpecialty: { type: String },
  doctorImage: { type: String },
  patientName: { type: String, required: true },
  gender: { type: String },
  phone: { type: String },
  appointmentDate: { type: String, required: true },
  appointmentTime: { type: String, required: true },
  fee: { type: Number },
  status: { type: String, default: 'pending' },
}, { timestamps: true });

export default mongoose.model('Appointment', appointmentSchema);

// Appointment model: stores user appointment meta. Timestamps track creation/updates.
