import express from "express"; // Express framework for routing
import { registerUser, loginUser } from "../controllers/authController.js"; // Auth controller methods
import { protect } from "../middlewares/authMiddleware.js"; // Auth middleware (optional use)

const router = express.Router(); // Initialize router instance

// Route to register a new user
router.post("/register", registerUser);

// Route to login existing user
router.post("/login", loginUser);

export default router; // Export auth routes
