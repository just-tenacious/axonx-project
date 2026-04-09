import mongoose from 'mongoose';

const likeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true, required: true },
  targetType: { type: String, enum: ['paper', 'comment', 'event'], required: true },
  targetId: { type: mongoose.Schema.Types.ObjectId, index: true, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Like', likeSchema);
