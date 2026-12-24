import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true, trim: true },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

export default mongoose.model('Review', reviewSchema);
