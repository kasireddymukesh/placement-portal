import express from "express";
import { applyJob, getMyApplications } from "../controllers/applicationController.js";

const router = express.Router();

router.post("/apply", applyJob);
router.get("/my/:student_id", getMyApplications);

export default router;