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
        videoUrl: `<iframe width="560" height="315" src="https://www.youtube.com/embed/DdFgUUNLEnI?si=0Kw2T7g-ZqlSkEwG" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        thumbnail: "https://www.pexels.com/photo/darling-riva-27678227/",
        category: "Frontend",
        owner: user._id,
        channel: channel._id,
      },
      {
        title: "Node.js Crash Course",
        description: "Backend tutorial",
        videoUrl: `<iframe width="560" height="315" src="https://www.youtube.com/embed/WAqmN3BhIA0?si=9920kPEnkCLyio2u" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        thumbnail: "https://www.pexels.com/photo/dream-27796994/",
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
