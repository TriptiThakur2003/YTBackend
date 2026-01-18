import Video from "../models/Video.js"; // Video model for CRUD operations
import Channel from "../models/Channel.js"; // Channel model to link videos

// Get all videos with optional filters
export const getAllVideos = async (req, res, next) => {
  try {
    const { category, search } = req.query; // read query params for filtering

    let filter = {}; // base filter object

    // apply category filter if selected
    if (category && category !== "All") {
      filter.category = new RegExp(`^${category}$`, "i");
    }

    // apply title search filter
    if (search) {
      filter.title = { $regex: search, $options: "i" }; // case-insensitive search
    }

    const videos = await Video.find(filter) // fetch videos based on filters
      .populate("channel", "channelName") // attach channel name
      .populate("owner", "username") // attach owner username
      .sort({ createdAt: -1 }); // newest videos first

    res.status(200).json({
      success: true,
      count: videos.length, // total videos count
      data: videos,
    });
  } catch (error) {
    next(error); // forward error to error middleware
  }
};

// Get single video by id and increase views
export const getVideoById = async (req, res, next) => {
  try {
    const video = await Video.findById(req.params.id) // find video by id
      .populate("channel", "channelName") // include channel info
      .populate("owner", "username"); // include owner info

    if (!video) {
      res.status(404);
      throw new Error("Video not found");
    }

    video.views += 1; // increment view count
    await video.save(); // persist updated views

    res.status(200).json({
      success: true,
      data: video,
    });
  } catch (error) {
    next(error); // pass error to handler
  }
};

// Upload a new video
export const createVideo = async (req, res, next) => {
  try {
    const { title, description, videoUrl, thumbnail, category } = req.body; // extract video data

    if (!title || !videoUrl || !thumbnail) {
      res.status(400);
      throw new Error("Title, video URL and thumbnail are required");
    }

    const channel = await Channel.findOne({ owner: req.user.id }); // find user's channel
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
      channel: channel._id, // link video to channel
      owner: req.user.id, // set video owner
    });

    channel.videos.push(video._id); // add video to channel list
    channel.videos = channel.videos || []; // ensure videos array exists

    await channel.save(); // save updated channel

    res.status(201).json({
      success: true,
      message: "Video uploaded successfully",
      data: video,
    });
  } catch (error) {
    next(error); // handle upload errors
  }
};

// Update existing video details
export const updateVideo = async (req, res, next) => {
  try {
    const video = await Video.findById(req.params.id); // find video by id

    if (!video) {
      res.status(404);
      throw new Error("Video not found");
    }

    if (video.owner.toString() !== req.user.id) {
      res.status(403);
      throw new Error("You are not allowed to update this video");
    }

    Object.assign(video, req.body); // update allowed fields
    await video.save(); // save updated video

    res.status(200).json({
      success: true,
      message: "Video updated successfully",
      data: video,
    });
  } catch (error) {
    next(error); // forward error
  }
};

// Delete a video and unlink from channel
export const deleteVideo = async (req, res, next) => {
  try {
    const video = await Video.findById(req.params.id); // locate video

    if (!video) {
      res.status(404);
      throw new Error("Video not found");
    }

    if (video.owner.toString() !== req.user.id) {
      res.status(403);
      throw new Error("You are not allowed to delete this video");
    }

    await video.deleteOne(); // remove video document

    await Channel.findByIdAndUpdate(video.channel, {
      $pull: { videos: video._id }, // remove video reference from channel
    });

    res.status(200).json({
      success: true,
      message: "Video deleted successfully",
    });
  } catch (error) {
    next(error); // handle deletion errors
  }
};
