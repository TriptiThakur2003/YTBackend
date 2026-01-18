import mongoose from "mongoose"; // Mongoose library for schema and models

// Schema defining structure of a channel
const channelSchema = new mongoose.Schema(
  {
    channelName: {
      type: String, // name of the channel
      required: true, // channel name is mandatory
      unique: true, // prevent duplicate channel names
      trim: true, // remove extra spaces
    },
    description: {
      type: String, // channel description text
      default: "", // empty description by default
    },
    channelBanner: {
      type: String, // banner image URL
      default: "https://via.placeholder.com/1200x300", // fallback banner
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId, // reference to user
      ref: "User", // link channel to user model
      required: true, // channel must have an owner
    },
    subscribers: {
      type: Number, // total subscriber count
      default: 0, // start with zero subscribers
    },
    videos: [
      {
        type: mongoose.Schema.Types.ObjectId, // store video ids
        ref: "Video", // reference video model
      },
    ],
  },
  { timestamps: true } // auto add createdAt and updatedAt
);

const Channel = mongoose.model("Channel", channelSchema); // create Channel model

export default Channel; // export model for use across app
