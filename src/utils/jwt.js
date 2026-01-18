import jwt from "jsonwebtoken";// JWT library for token creation

// Generate JWT token using user id

export const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: "7d", // 7 days
  });
};

