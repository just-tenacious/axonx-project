import mongoose from 'mongoose';

const doctorProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  specialization: { type: [String], required: true },
  subSpecialization: { type: [String] },
  qualifications: [{
    degree: String,
    institution: String,
    year: Number
  }],
  experienceYears: { type: Number, min: 0 },
  currentHospitalId: { type: mongoose.Schema.Types.ObjectId, ref: 'HospitalProfile' },
  licenseNumber: { type: String, required: true },
  consultationFee: { type: Number, default: 0 },
  languagesSpoken: { type: [String] },
  consultationModes: {
    online: { type: Boolean, default: true },
    offline: { type: Boolean, default: false }
  },
  ratingAverage: { type: Number, default: 0 },
  totalReviews: { type: Number, default: 0 },
  verificationStatus: { type: String, enum: ['pending', 'verified', 'rejected'], default: 'pending' },
  totalPatientsHandled: { type: Number, default: 0 },
  researchInterests: { type: [String] },
  awards: { type: [String] }
}, { timestamps: true });

export default mongoose.model('DoctorProfile', doctorProfileSchema);
