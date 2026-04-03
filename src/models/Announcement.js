import mongoose from "mongoose";

const schema = new mongoose.Schema({
  title:       { type: String, required: true },
  description: { type: String, required: true },
  category:    { type: String, required: true },
  pinned:      { type: Boolean, default: false },
  expiresAt:   { type: Date, default: null },
  views:       { type: Number, default: 0 },
  createdAt:   { type: Date, default: Date.now },
});

export default mongoose.models.Announcement || mongoose.model("Announcement", schema);
