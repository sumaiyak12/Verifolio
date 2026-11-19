import express from "express";
import { protect } from "../middleware/auth.js";
import { generateInterviewQuestions, chatWithResume } from "../controllers/interviewController.js";
const router = express.Router();

router.post("/generate", protect, generateInterviewQuestions);
router.post("/resume-chat", protect, chatWithResume);

export default router;