const express = require("express");
const router = express.Router();

// Import controllers
const getAllEnquiries = require("../Controllers/Enquiry/getAllEnquiries");
const createNewEnquiry = require("../Controllers/Enquiry/createNewEnquiry");
const updateEnquiry = require("../Controllers/Enquiry/updateEnquiry");
const deleteEnquiry = require("../Controllers/Enquiry/deleteEnquiry");
const getEnquiryById = require("../Controllers/Enquiry/getEnquiryById");

// Import authentication middleware (uncomment when authentication is ready)
// const { authenticateToken } = require("../Auth/authMiddleware");

// Routes
// Get all enquiries with optional filters
router.get("/all", getAllEnquiries);

// Get enquiry by ID
router.get("/:enquiryNumber", getEnquiryById);

// Create new enquiry
router.post("/create", createNewEnquiry);

// Update enquiry
router.put("/:enquiryNumber", updateEnquiry);

// Delete enquiry
router.delete("/:enquiryNumber", deleteEnquiry);

// Protected routes (uncomment when authentication is implemented)
// router.get("/all", authenticateToken, getAllEnquiries);
// router.get("/:enquiryNumber", authenticateToken, getEnquiryById);
// router.post("/create", authenticateToken, createNewEnquiry);
// router.put("/:enquiryNumber", authenticateToken, updateEnquiry);
// router.delete("/:enquiryNumber", authenticateToken, deleteEnquiry);

module.exports = router;
