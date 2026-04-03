import mongoose from "mongoose";

const schema = new mongoose.Schema({
  action:  { type: String, required: true }, // "created" | "updated" | "deleted" | "pinned" | "unpinned"
  title:   { type: String, required: true },
  adminUsername: { type: String, default: "Admin" },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.ActivityLog || mongoose.model("ActivityLog", schema);
