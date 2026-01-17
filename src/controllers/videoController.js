import Video from "../models/Video.js";
import Channel from "../models/Channel.js";

/**
 * GET ALL VIDEOS
 */
// export const getAllVideos = async (req, res, next) => {
//   try {
//     const videos = await Video.find()
//       .populate("channel", "channelName")
//       .populate("owner", "username");

//     res.status(200).json({
//       success: true,
//       count: videos.length,
//       data: videos,
//     });
//   } catch (error) {
//     next(error);
//   }
// };

export const getAllVideos = async (req, res, next) => {
  try {
    const { category, search } = req.query;

    let filter = {};

    // Category filter
    if (category && category !== "All") {
      filter.category = new RegExp(`^${category}$`, "i");
    }

    // Search by title
    if (search) {
      filter.title = { $regex: search, $options: "i" }; // case-insensitive
    }

    const videos = await Video.find(filter)
      .populate("channel", "channelName")
      .populate("owner", "username")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: videos.length,
      data: videos,
    });
  } catch (error) {
    next(error);
  }
};

export const getVideoById = async (req, res, next) => {
  try {
    const video = await Video.findById(req.params.id)
      .populate("channel", "channelName")
      .populate("owner", "username");

    if (!video) {
      res.status(404);
      throw new Error("Video not found");
    }

    // Increase views
    video.views += 1;
    await video.save();

    res.status(200).json({
      success: true,
      data: video,
    });
  } catch (error) {
    next(error);
  }
};

export const createVideo = async (req, res, next) => {
  try {
    const { title, description, videoUrl, thumbnail, category } = req.body;

    if (!title || !videoUrl || !thumbnail) {
      res.status(400);
      throw new Error("Title, video URL and thumbnail are required");
    }

    // Find user's channel
    const channel = await Channel.findOne({ owner: req.user.id });
    if (!channel) {
      res.status(403);
      throw new Error("Create a channel before uploading videos");
    }

    const video = await Video.create({
      title,
      description,
      videoUrl,
      thumbnail,
      category,
      channel: channel._id,
      owner: req.user.id,
    });

    // Push video into channel
    channel.videos.push(video._id); 
    channel.videos = channel.videos || [];  

    await channel.save();

    res.status(201).json({
      success: true,
      message: "Video uploaded successfully",
      data: video,
    });
  } catch (error) {
    next(error);
  }
};
export const updateVideo = async (req, res, next) => {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      res.status(404);
      throw new Error("Video not found");
    }

    if (video.owner.toString() !== req.user.id) {
      res.status(403);
      throw new Error("You are not allowed to update this video");
    }

    Object.assign(video, req.body);
    await video.save();

    res.status(200).json({
      success: true,
      message: "Video updated successfully",
      data: video,
    });
  } catch (error) {
    next(error);
  }
};
export const deleteVideo = async (req, res, next) => {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      res.status(404);
      throw new Error("Video not found");
    }

    if (video.owner.toString() !== req.user.id) {
      res.status(403);
      throw new Error("You are not allowed to delete this video");
    }

    await video.deleteOne();

    // Remove from channel
    await Channel.findByIdAndUpdate(video.channel, {
      $pull: { videos: video._id },
    });

    res.status(200).json({
      success: true,
      message: "Video deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

// export const getVideosByCategory = async (req, res, next) => {
//   try {
//     const { category } = req.query; // e.g., /api/videos?category=Education
//     const filter = category ? { category } : {};
//     console.log(category)
//     const videos = await Video.find(filter)
//       .populate("channel", "channelName")
//       .populate("owner", "username");

//     res.status(200).json({
//       success: true,
//       count: videos.length,
//       data: videos,
//     });
//   } catch (error) {
//     next(error);
//   }
// };

