import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";
import {protect} from "../middlewares/authMiddleware.js"

const router = express.Router();

// Register user
router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/me", protect, (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
});
export default router;
