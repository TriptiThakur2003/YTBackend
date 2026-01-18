import jwt from "jsonwebtoken"; // JWT library for token verification

// Middleware to protect private routes
export const protect = (req, res, next) => {
  let token; // variable to store auth token

  // check if authorization header exists and uses Bearer scheme
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1]; // extract token from header
  }

  // block request if token is missing
  if (!token) {
    res.status(401);
    return next(new Error("Authorization token missing"));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // verify token validity
    req.user = decoded; // attach user data to request
    next(); // allow request to continue
  } catch (error) {
    res.status(401);
    next(new Error("Invalid or expired token")); // handle invalid token
  }
};
