import express from "express";
import {
  addComment,
  getCommentsByVideo,
  updateComment,
  deleteComment,
} from "../controllers/commentController.js";

import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Add comment
router.post("/:videoId", protect, addComment);

// Get comments for a video
router.get("/:videoId", getCommentsByVideo);

// Edit comment
router.put("/edit/:id", protect, updateComment);

// Delete comment
router.delete("/delete/:id", protect, deleteComment);

export default router;
