import mongoose from "mongoose"; // Mongoose for schema and database modeling

// Schema defining structure of a comment
const commentSchema = new mongoose.Schema(
  {
    text: {
      type: String, // actual comment content
      required: [true, "Comment text is required"], // text must be provided
      trim: true, // remove unnecessary spaces
    },
    video: {
      type: mongoose.Schema.Types.ObjectId, // linked video id
      ref: "Video", // reference video model
      required: true, // comment must belong to a video
    },
    user: {
      type: mongoose.Schema.Types.ObjectId, // user who posted comment
      ref: "User", // reference user model
      required: true, // comment must have an owner
    },
  },
  { timestamps: true } // auto store createdAt and updatedAt
);

const Comment = mongoose.model("Comment", commentSchema); // create Comment model

export default Comment; // export model for reuse
