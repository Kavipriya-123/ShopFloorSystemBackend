const jwt = require("jsonwebtoken");

/**
 * Middleware to authenticate JWT tokens
 */
const authenticateToken = (req, res, next) => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access token is required",
      });
    }

    // Verify token
    const jwtSecret = process.env.JWT_SECRET || "your-default-secret-key";

    jwt.verify(token, jwtSecret, (err, decoded) => {
      if (err) {
        if (err.name === "TokenExpiredError") {
          return res.status(401).json({
            success: false,
            message: "Token has expired",
          });
        } else if (err.name === "JsonWebTokenError") {
          return res.status(401).json({
            success: false,
            message: "Invalid token",
          });
        } else {
          return res.status(401).json({
            success: false,
            message: "Token verification failed",
          });
        }
      }

      // Add user info to request object
      req.user = decoded;
      next();
    });
  } catch (error) {
    console.error("Authentication middleware error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error during authentication",
    });
  }
};

/**
 * Middleware to check if user has specific role
 */
const authorizeRole = (allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    // If allowedRoles is provided, check role authorization
    if (allowedRoles && allowedRoles.length > 0) {
      if (!allowedRoles.includes(req.user.roleId)) {
        return res.status(403).json({
          success: false,
          message: "Insufficient permissions",
        });
      }
    }

    next();
  };
};

module.exports = {
  authenticateToken,
  authorizeRole,
};
