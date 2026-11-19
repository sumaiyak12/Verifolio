import express from "express";
import {
  syncResume,
  analyzeAts,
  verifyGithub,
  getTrustScore,
  addEndorsement,
  getAnalytics,
  verifyCredential,
  getJobMatches,
  getRecruiterSummary
} from "../controllers/advancedController.js";

const router = express.Router();

router.post("/resume-sync", syncResume);
router.post("/ats-analyze", analyzeAts);
router.post("/github-verify", verifyGithub);
router.get("/trust-score/:userId", getTrustScore);
router.post("/endorse", addEndorsement);
router.get("/analytics/:userId", getAnalytics);
router.get("/verify-credential", verifyCredential);
router.post("/verify-credential", verifyCredential);
router.get("/job-matches/:userId", getJobMatches);
router.get("/recruiter-summary/:userId", getRecruiterSummary);

export default router;
