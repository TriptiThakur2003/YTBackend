import mongoose from "mongoose"; // Mongoose for defining schemas and models

// Schema defining structure of a video
const videoSchema = new mongoose.Schema(
  {
    title: {
      type: String, // video title text
      required: true, // title is mandatory
      trim: true, // remove extra spaces
    },

    description: {
      type: String, // video description
      trim: true, // clean up spacing
    },

    videoUrl: {
      type: String, // embedded video or source URL
      required: true, // video URL must be provided
    },

    thumbnail: {
      type: String, // thumbnail image URL
      required: true, // thumbnail is required
    },

    category: {
      type: String, // video category label
      default: "General", // default category
    },

    views: {
      type: Number, // total view count
      default: 0, // start from zero
    },

    likes: {
      type: Number, // total likes count
      default: 0, // start from zero
    },

    dislikes: {
      type: Number, // total dislikes count
      default: 0, // start from zero
    },

    channel: {
      type: mongoose.Schema.Types.ObjectId, // linked channel id
      ref: "Channel", // reference channel model
      required: true, // video must belong to a channel
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId, // video owner id
      ref: "User", // reference user model
      required: true, // video must have an owner
    },
  },
  { timestamps: true } // auto store createdAt and updatedAt
);

export default mongoose.model("Video", videoSchema); // export Video model
