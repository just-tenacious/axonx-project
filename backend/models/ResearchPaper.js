import mongoose from 'mongoose';

const researchPaperSchema = new mongoose.Schema({
  title: { type: String, required: true },
  abstract: String,
  authors: { type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], index: true },
  publishedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  domain: String,
  subDomain: String,
  pdfUrl: String,
  tags: [String],
  visibility: { type: String, enum: ['public', 'private'], default: 'public' },
  likesCount: { type: Number, default: 0 },
  commentsCount: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model('ResearchPaper', researchPaperSchema);
