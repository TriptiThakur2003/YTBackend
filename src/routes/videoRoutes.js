import express from "express"; // Express routing
import {
  getAllVideos,
  getVideoById,
  createVideo,
  updateVideo,
  deleteVideo,
} from "../controllers/videoController.js";

import { protect } from "../middlewares/authMiddleware.js"; // JWT check

const router = express.Router(); // Video router

// Get list of all videos
router.get("/", getAllVideos);

// Get single video details
router.get("/:id", getVideoById);

// Upload a new video (auth required)
router.post("/", protect, createVideo);

// Edit video info (owner only)
router.put("/:id", protect, updateVideo);

// Delete a video from platform
router.delete("/:id", protect, deleteVideo);
 
export default router; // Export video routes
