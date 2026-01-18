import express from "express"; // Express router
import {
  addComment,
  getCommentsByVideo,
  updateComment,
  deleteComment,
} from "../controllers/commentController.js";

import { protect } from "../middlewares/authMiddleware.js"; // Auth middleware

const router = express.Router(); // Comment router

// Post a new comment on a video
router.post("/:videoId", protect, addComment);

// Get all comments related to a video
router.get("/:videoId", getCommentsByVideo);

// Update comment text (comment owner only)
router.put("/edit/:id", protect, updateComment);

// Remove a comment permanently
router.delete("/delete/:id", protect, deleteComment);

export default router; // Export comment routes
