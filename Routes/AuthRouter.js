const express = require("express");
const router = express.Router();
const login = require("../Auth/login");

// Login route
router.post("/login", login);

// Logout route (optional - mainly for client-side token removal)
router.post("/logout", (req, res) => {
  // Since JWT is stateless, logout is mainly handled on client side
  // But you can implement token blacklisting here if needed
  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
});

module.exports = router;
