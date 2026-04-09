import mongoose from 'mongoose';

const chatSchema = new mongoose.Schema({
  participants: { type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], index: true },
  lastMessage: String,
  lastMessageAt: Date,
  isGroup: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model('Chat', chatSchema);
