import Comment from "../models/Comment.js"; // Comment model for DB operations
import Video from "../models/Video.js"; // Video model to validate video existence

// Add comment to a video
export const addComment = async (req, res, next) => {
  try {
    const { text } = req.body; // extract comment text from request body
    const { videoId } = req.params; // get video id from route params

    // check if comment text is provided
    if (!text) {
      return res.status(400).json({
        success: false,
        message: "Comment text is required",
      });
    }

    const video = await Video.findById(videoId); // verify video exists
    if (!video) {
      return res.status(404).json({
        success: false,
        message: "Video not found",
      });
    }

    const comment = await Comment.create({
      text, // comment content
      video: videoId, // linked video id
      user: req.user.id, // logged-in user id
    });

    res.status(201).json({
      success: true,
      data: comment,
    });
  } catch (error) {
    next(error); // forward error to global error handler
  }
};

// Fetch comments for a video
export const getCommentsByVideo = async (req, res, next) => {
  try {
    const { videoId } = req.params; // get video id from URL

    const comments = await Comment.find({ video: videoId }) // fetch comments for video
      .populate("user", "username avatar") // attach user details
      .sort({ createdAt: -1 }); // latest comments first

    res.status(200).json({
      success: true,
      count: comments.length, // total comments count
      data: comments,
    });
  } catch (error) {
    next(error); // pass error to middleware
  }
};

// Edit comment (owner only)
export const updateComment = async (req, res, next) => {
  try {
    const { text } = req.body; // updated comment text

    const comment = await Comment.findById(req.params.id); // find comment by id

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: "Comment not found",
      });
    }

    // ensure only comment owner can edit
    if (comment.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to edit this comment",
      });
    }

    comment.text = text || comment.text; // update text if provided
    await comment.save(); // save changes to DB

    res.status(200).json({
      success: true,
      data: comment,
    });
  } catch (error) {
    next(error); // handle unexpected errors
  }
};

// Delete comment (owner only)
export const deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id); // locate comment

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: "Comment not found",
      });
    }

    // ensure only owner can delete comment
    if (comment.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this comment",
      });
    }

    await comment.deleteOne(); // remove comment from database

    res.status(200).json({
      success: true,
      message: "Comment deleted successfully",
    });
  } catch (error) {
    next(error); // send error to error middleware
  }
};
