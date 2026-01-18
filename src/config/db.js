

import mongoose from "mongoose";

// connecting databse using the mongodb uri from the env -- i have used mongodb atlas 
const connectDB = async () => { 

  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);

    console.log(`🟢 MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("🔴 MongoDB connection failed");
    console.error(error.message);
    process.exit(1); // Stop server if DB fails
  }
};

export default connectDB;
