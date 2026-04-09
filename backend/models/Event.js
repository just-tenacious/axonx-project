import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  hostedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  department: String,
  subDepartment: String,
  date: Date,
  location: String,
  attendeesCount: { type: Number, default: 0 },
  images: [String]
}, { timestamps: true });

export default mongoose.model('Event', eventSchema);
