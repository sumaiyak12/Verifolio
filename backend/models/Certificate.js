import mongoose from "mongoose";

const certificateSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    issuer: String,
    fileUrl: String,
    verified: { type: Boolean, default: false },
    fraudCheck: {
      status: { type: String, enum: ["pending", "passed", "flagged"], default: "pending" },
      notes: String
    }
  },
  { timestamps: true }
);

export default mongoose.model("Certificate", certificateSchema);