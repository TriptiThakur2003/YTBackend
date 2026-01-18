import express from "express"; // Router from express
import {
  createChannel,
  getChannelById,
} from "../controllers/channelController.js";
import { protect } from "../middlewares/authMiddleware.js"; // JWT protection

const router = express.Router(); // Channel router

// Create a new channel (only logged-in users)
router.post("/", protect, createChannel);

// Fetch channel details using channel ID
router.get("/:id", getChannelById);

export default router; // Export channel routes
