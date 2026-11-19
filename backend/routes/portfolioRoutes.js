import express from "express";
import { protect } from "../middleware/auth.js";
import upload from "../middleware/upload.js";
import {
  getPortfolioBySlug,
  updateProfile,
  addSkill,
  deleteSkill,
  addProject,
  deleteProject,
  addCertificate,
  deleteCertificate,
  addAchievement,
  deleteAchievement
} from "../controllers/portfolioController.js";

const router = express.Router();

router.get("/:slug", getPortfolioBySlug);
router.put("/profile", protect, updateProfile);

router.post("/skills", protect, addSkill);
router.delete("/skills/:id", protect, deleteSkill);

router.post("/projects", protect, addProject);
router.delete("/projects/:id", protect, deleteProject);

router.post("/certificates", protect, upload.single("certificate"), addCertificate);
router.delete("/certificates/:id", protect, deleteCertificate);

router.post("/achievements", protect, addAchievement);
router.delete("/achievements/:id", protect, deleteAchievement);

export default router;
