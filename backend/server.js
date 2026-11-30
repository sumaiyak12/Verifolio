import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import fs from "fs";
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import portfolioRoutes from "./routes/portfolioRoutes.js";
import recruiterRoutes from "./routes/recruiterRoutes.js";
import skillGapRoutes from "./routes/skillGapRoutes.js";
import interviewRoutes from "./routes/interviewRoutes.js";
import certificateRoutes from "./routes/certificateRoutes.js";
import advancedRoutes from "./routes/advancedRoutes.js";

dotenv.config();

// Ensure uploads folder exists (handles /tmp in serverless environments)
const isVercel = Boolean(process.env.VERCEL);
const uploadsDir = isVercel
  ? "/tmp/uploads"
  : path.resolve(process.cwd(), "uploads");

if (!fs.existsSync(uploadsDir)) {
  try {
    fs.mkdirSync(uploadsDir, { recursive: true });
  } catch {}
}

connectDB();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(uploadsDir));

app.use("/api/auth", authRoutes);
app.use("/api/portfolio", portfolioRoutes);
app.use("/api/recruiter", recruiterRoutes);
app.use("/api/skill-gap", skillGapRoutes);
app.use("/api/interview", interviewRoutes);
app.use("/api/certificates", certificateRoutes);
app.use("/api/advanced", advancedRoutes);

app.get("/api", (req, res) => res.json({ message: "Verifolio API is running" }));
app.get("/", (req, res) => res.send("SkillProof / Verifolio API running"));

// Global error handler for JSON responses (Multer + general)
app.use((err, req, res, next) => {
  console.error("Server Error:", err.message);
  res.status(err.status || 400).json({ message: err.message || "An unexpected error occurred" });
});

if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

export default app;
