import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true, required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'DoctorProfile', index: true, required: true },
  hospitalId: { type: mongoose.Schema.Types.ObjectId, ref: 'HospitalProfile' },
  date: { type: Date, required: true },
  timeSlot: { type: String, required: true },
  status: { type: String, enum: ['pending', 'confirmed', 'completed', 'cancelled'], default: 'pending' },
  consultationType: { type: String, enum: ['online', 'offline'], required: true },
  notes: String
}, { timestamps: true });

export default mongoose.model('Appointment', appointmentSchema);
