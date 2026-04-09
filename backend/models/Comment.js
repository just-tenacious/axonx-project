import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  targetType: { type: String, enum: ['paper'], required: true },
  targetId: { type: mongoose.Schema.Types.ObjectId, index: true, required: true },
  content: { type: String, required: true },
  parentCommentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Comment' },
  likesCount: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model('Comment', commentSchema);
