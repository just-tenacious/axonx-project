import mongoose from 'mongoose';

const savedItemSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true, required: true },
  itemType: { type: String, enum: ['paper', 'event', 'doctor'], required: true },
  itemId: { type: mongoose.Schema.Types.ObjectId, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('SavedItem', savedItemSchema);
