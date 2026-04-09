import mongoose from 'mongoose';

const studentProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  fieldOfStudy: String,
  currentDegree: String,
  university: String,
  yearOfStudy: Number,
  interests: [String],
  skills: [String],
  certifications: [String],
  careerGoals: String
}, { timestamps: true });

export default mongoose.model('StudentProfile', studentProfileSchema);
