import Channel from "../models/Channel.js";
import User from "../models/User.js";

// /  CREATE CHANNEL (1 user → 1 channel) 
export const createChannel = async (req, res, next) => {
  try {
    const { channelName, description } = req.body;

    if (!channelName) {
      res.status(400);
      throw new Error("Channel name is required");
    }

    // Check if user already has a channel
    const user = await User.findById(req.user.id);
    if (user.channels.length > 0) {
      res.status(403);
      throw new Error("User already has a channel");
    }

    // Unique channel name
    const channelExists = await Channel.findOne({ channelName });
    if (channelExists) {
      res.status(409);
      throw new Error("Channel name already taken");
    }

    const channel = await Channel.create({
      channelName,
      description,
      owner: req.user.id,
      channelBanner:
        "https://images.pexels.com/photos/33440278/pexels-photo-33440278.jpeg",
    });

    // Link channel to user
    user.channels.push(channel._id);
    await user.save();

    res.status(201).json({
      success: true,
      message: "Channel created successfully",
      data: channel,
    });
  } catch (error) {
    next(error);
  }
};

// get chennel with the id provided by the frontend 
export const getChannelById = async (req, res, next) => {
  try {
    const channel = await Channel.findById(req.params.id)
      .populate("owner", "username email avatar");

    if (!channel) {
      res.status(404);
      throw new Error("Channel not found");
    }
    // if channel exist then return with success and channel details
    res.status(200).json({
      success: true,
      data: {
        _id: channel._id,
        channelName: channel.channelName,
        description: channel.description,
        channelBanner: channel.channelBanner,
        owner: channel.owner,
        subscribers: channel.subscribers,
        videos: channel.videos, // IDs only
        createdAt: channel.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};
