import express from "express";
import { createFeedback, getAllFeedback } from "../controller/FeedbackController.js";

const router = express.Router();

// POST feedback
router.post("/add", createFeedback);
router.get("/all", getAllFeedback);

export default router;
