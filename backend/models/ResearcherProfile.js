import mongoose from 'mongoose';

const researcherProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  fieldOfStudy: String,
  subField: String,
  qualifications: [String],
  institution: String,
  publishedPapersCount: { type: Number, default: 0 },
  citationsCount: { type: Number, default: 0 },
  hIndex: { type: Number, default: 0 },
  researchInterests: [String],
  awards: [String],
  experienceYears: Number
}, { timestamps: true });

export default mongoose.model('ResearcherProfile', researcherProfileSchema);
