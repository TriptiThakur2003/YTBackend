import express from "express";

const router = express.Router();

// Test route
router.get("/test", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Test route is working! 🚀",
  });
});

export default router;
