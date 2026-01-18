// Global error handling middleware
const errorHandler = (err, req, res, next) => {
  console.log("💥 ERROR HANDLER HIT"); // log when error handler is triggered
  console.log(err); // print full error for debugging

  res.status(500).json({
    success: false,
    message: err.message || "Server Error", // send safe error message to client
  });
};

export default errorHandler; // export middleware for app-wide use
