import mongoose from "mongoose";

const analyticsSchema = new mongoose.Schema(
  {
    candidate: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    viewerType: { type: String, enum: ["recruiter", "guest", "student"], default: "recruiter" },
    action: { type: String, default: "view_portfolio" }
  },
  { timestamps: true }
);

export default mongoose.model("Analytics", analyticsSchema);
