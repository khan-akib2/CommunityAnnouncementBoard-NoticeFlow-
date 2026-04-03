import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({
  username:             { type: String, required: true, unique: true, trim: true },
  password:             { type: String, required: true },
  securityQuestion:     { type: String, default: null }, // the question text
  securityAnswerHash:   { type: String, default: null }, // bcrypt hash of the answer
  isSetupComplete:      { type: Boolean, default: false }, // false = first login, show setup
  createdAt:            { type: Date, default: Date.now },
});

export default mongoose.models.Admin || mongoose.model("Admin", adminSchema);
