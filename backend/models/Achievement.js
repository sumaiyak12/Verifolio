import mongoose from "mongoose";

const achievementSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, enum: ["leetcode", "hackathon", "internship", "certification", "other"], required: true },
    title: { type: String, required: true },
    date: { type: Date, required: true },
    description: String
  },
  { timestamps: true }
);

export default mongoose.model("Achievement", achievementSchema);