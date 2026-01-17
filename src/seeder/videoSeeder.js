import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Video from "../models/Video.js";
import Channel from "../models/Channel.js";
import User from "../models/User.js";

dotenv.config();

connectDB();

const seedVideos = async () => {
  try {
    // 1️⃣ Find sample user and channel
    const user = await User.findOne();
    const channel = await Channel.findOne({ owner: user._id });

    // 2️⃣ Sample data
    const videos = [
      {
        title: "React Hooks Explained",
        description: "Beginner friendly",
        videoUrl: "https://youtube.com/react-hooks",
        thumbnail: "https://img.com/react.jpg",
        category: "Frontend",
        owner: user._id,
        channel: channel._id,
      },
      {
        title: "Node.js Crash Course",
        description: "Backend tutorial",
        videoUrl: "https://youtube.com/node-crash",
        thumbnail: "https://img.com/node.jpg",
        category: "Backend",
        owner: user._id,
        channel: channel._id,
      },
    ];

    // 3️⃣ Insert videos
    const createdVideos = await Video.insertMany(videos);

    // 4️⃣ Add videos to channel
    channel.videos = channel.videos.concat(createdVideos.map((v) => v._id));
    await channel.save();

    console.log("✅ Sample videos seeded successfully");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedVideos();
