import mongoose from 'mongoose';

const doctorAvailabilitySchema = new mongoose.Schema({
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'DoctorProfile', required: true, index: true },
  dayOfWeek: { type: String, enum: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], required: true },
  timeSlots: [{
    startTime: String,
    endTime: String
  }],
  isAvailable: { type: Boolean, default: true },
  timezone: { type: String }
}, { timestamps: true });

export default mongoose.model('DoctorAvailability', doctorAvailabilitySchema);
