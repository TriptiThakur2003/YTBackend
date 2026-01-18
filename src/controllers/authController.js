import User from "../models/User.js";
import { generateToken } from "../utils/jwt.js";  
import {
  isValidEmail,
  isValidPassword,
  isValidUsername,
} from "../utils/validators.js";

// register function to register the user with the required input details
export const registerUser = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;

    // Required fields
    if (!username || !email || !password) {
      res.status(400);
      throw new Error("All fields are required");
    }

    // Field validations
    if (!isValidUsername(username)) {
      res.status(400);
      throw new Error("Username must be at least 3 characters");
    }

    if (!isValidEmail(email)) {
      res.status(400);
      throw new Error("Invalid email format");
    }

    if (!isValidPassword(password)) {
      res.status(400);
      throw new Error("Password must be at least 6 characters");
    }

    // Existing user check
    const userExists = await User.findOne({ email });
    if (userExists) {
      res.status(409);
      throw new Error("User already exists");
    }

    const user = await User.create({ username, email, password });

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: {
        _id: user._id,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
        token: generateToken(user._id),
      },
    });
  } catch (error) {
    next(error);
  }
};
 
// login user - to login the existing user 
export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    // validation of feild exist
    if (!email || !password) {
      res.status(400);
      throw new Error("Email and password are required");
    }

    if (!isValidEmail(email)) {
      res.status(400);
      throw new Error("Invalid email format");
    }

    // await to find if user exist
    const user = await User.findOne({ email });

    if (!user || !(await user.matchPassword(password))) {
      res.status(401);
      throw new Error("Invalid email or password");
    }

    // if exist the return with success and user required details
    res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        _id: user._id,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
        token: generateToken(user._id),
        channelId: user.channels.length > 0 ? user.channels[0] : null
      },
    });
  } catch (error) {
    next(error);
  }
};

