import mongoose from "mongoose";

const endorsementSchema = new mongoose.Schema(
  {
    candidate: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    endorserName: { type: String, required: true },
    endorserRole: { type: String, default: "Industry Professional" },
    skillName: { type: String, required: true },
    comment: { type: String, default: "" }
  },
  { timestamps: true }
);

export default mongoose.model("Endorsement", endorsementSchema);
