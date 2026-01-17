import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/db.js";
import path from "path"; 

/**
 * Load environment variables
 */
// dotenv.config();

dotenv.config({ path: path.resolve("./.env") });

/**
 * Define PORT
 */
const PORT = process.env.PORT || 5000;

/**
 * Start server
 */
connectDB();

app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
