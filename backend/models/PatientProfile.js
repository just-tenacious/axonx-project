import mongoose from 'mongoose';

const patientProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  bloodGroup: String,
  medicalHistory: [{
    condition: String,
    notes: String
  }],
  allergies: [String],
  currentMedications: [String],
  emergencyContact: {
    name: String,
    relation: String,
    phone: String
  },
  preferredLanguage: String,
  insuranceDetails: String
}, { timestamps: true });

export default mongoose.model('PatientProfile', patientProfileSchema);
