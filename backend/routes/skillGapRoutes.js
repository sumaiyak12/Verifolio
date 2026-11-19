import express from "express";
import { getSkillGap } from "../controllers/skillGapController.js";
const router = express.Router();
router.get("/:userId", getSkillGap);
export default router;