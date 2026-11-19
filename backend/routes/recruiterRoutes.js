import express from "express";
import { protect, requireRole } from "../middleware/auth.js";
import { searchCandidates } from "../controllers/recruiterController.js";
const router = express.Router();

router.get("/search", protect, requireRole("recruiter", "admin"), searchCandidates);

export default router;