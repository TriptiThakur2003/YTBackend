import express from "express"; // Express framework
import authRoutes from "./routes/authRoutes.js"; // Auth related routes
import testRoutes from "./routes/testRoutes.js"; // Test routes
import errorHandler from "./middlewares/errorMiddleware.js"; // Global error handler
import channelRoutes from "./routes/channelRoutes.js"; // Channel APIs
import videoRoutes from "./routes/videoRoutes.js"; // Video APIs
import commentRoutes from "./routes/commentRoutes.js"; // Comment APIs
import cors from "cors"; // CORS middleware

const app = express(); // Initialize express app

// Enable CORS for frontend connection
app.use(cors({
  origin: "http://localhost:5173", // Frontend URL
  credentials: true, // Allow credentials if needed
}));

// Parse incoming JSON data
app.use(express.json());

// Route mappings
app.use("/api/auth", authRoutes); // Auth endpoints
app.use("/api", testRoutes); // Test endpoints
app.use("/api/channels", channelRoutes); // Channel endpoints
app.use("/api/videos", videoRoutes); // Video endpoints
app.use("/api/comments", commentRoutes); // Comment endpoints

// ❗ Error handler should always be last
app.use(errorHandler);

export default app; // Export app instance
