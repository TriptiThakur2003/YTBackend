import express from "express";
import authRoutes from "./routes/authRoutes.js";
import testRoutes from "./routes/testRoutes.js";
import errorHandler from "./middlewares/errorMiddleware.js"; 
import channelRoutes from "./routes/channelRoutes.js"; 
import videoRoutes from "./routes/videoRoutes.js"; 
import commentRoutes from "./routes/commentRoutes.js";
import cors from "cors";

const app = express();

app.use(cors({
  origin: "http://localhost:5173", // frontend URL
  credentials: true, // if you use cookies / auth
}));

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api", testRoutes);
app.use("/api/channels", channelRoutes);
app.use("/api/videos", videoRoutes);
app.use("/api/comments", commentRoutes);

// ❗ MUST BE LAST
app.use(errorHandler);

export default app;

// Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NmI5ZDM2MjYwZmMxMzU0ZWM3ZGI2ZCIsImlhdCI6MTc2ODY2MjEyMSwiZXhwIjoxNzY5MjY2OTIxfQ.1MH5OZq4tfpy1JlUaGcNvzZWZB6-VG8-cbKRRXlRAag