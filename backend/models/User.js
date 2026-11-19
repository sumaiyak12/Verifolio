import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["candidate", "recruiter", "admin"], default: "candidate" },
    slug: { type: String, unique: true, sparse: true },
    bio: { type: String, default: "" },
    resumeText: { type: String, default: "" },
    targetRole: { type: String, default: "Full Stack Developer" },
    githubUsername: { type: String, default: "" },
    trustScore: { type: Number, default: 75 },
    atsScore: { type: Number, default: 0 },
    viewsCount: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);