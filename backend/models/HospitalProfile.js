import mongoose from 'mongoose';

const hospitalProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  hospitalName: { type: String, required: true },
  registrationNumber: { type: String, required: true },
  address: {
    fullAddress: String,
    city: String,
    state: String,
    country: String,
    pincode: String
  },
  departments: { type: [String] },
  facilities: {
    emergency: { type: Boolean, default: false },
    ICU: { type: Boolean, default: false },
    NICU: { type: Boolean, default: false },
    PICU: { type: Boolean, default: false },
    operationTheatres: { type: Boolean, default: false },
    bloodBank: { type: Boolean, default: false },
    pharmacy: { type: Boolean, default: false },
    laboratory: { type: Boolean, default: false },
    radiology: { type: Boolean, default: false },
    ambulance: { type: Boolean, default: false },
    dialysis: { type: Boolean, default: false },
    cancerTreatment: { type: Boolean, default: false },
    cardiacCare: { type: Boolean, default: false },
    traumaCenter: { type: Boolean, default: false },
    physiotherapy: { type: Boolean, default: false },
    mentalHealthServices: { type: Boolean, default: false },
    organTransplant: { type: Boolean, default: false },
    rehabilitation: { type: Boolean, default: false },
    telemedicine: { type: Boolean, default: false },
    homeCareServices: { type: Boolean, default: false }
  },
  contactDetails: {
    phone: String,
    email: String,
    website: String
  },
  establishedYear: Number,
  doctors: [{ type: mongoose.Schema.Types.ObjectId, ref: 'DoctorProfile' }],
  accreditation: String,
  images: { type: [String] },
  ratingAverage: { type: Number, default: 0 },
  totalReviews: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model('HospitalProfile', hospitalProfileSchema);
