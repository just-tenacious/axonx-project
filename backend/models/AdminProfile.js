import mongoose from 'mongoose';

const adminProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  permissions: {
    manageUsers: Boolean,
    manageHospitals: Boolean,
    manageReports: Boolean,
    manageContent: Boolean
  },
  roleLevel: { type: String, enum: ['super_admin', 'moderator'] },
  activityLogs: [String]
}, { timestamps: true });

export default mongoose.model('AdminProfile', adminProfileSchema);
