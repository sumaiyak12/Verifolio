import express from "express";
import { protect } from "../middleware/auth.js";
import upload from "../middleware/upload.js";
import { uploadCertificate, runFraudCheck } from "../controllers/certificateController.js";
const router = express.Router();

router.post("/", protect, upload.single("certificate"), uploadCertificate);
router.post("/:id/verify", protect, runFraudCheck);

export default router;