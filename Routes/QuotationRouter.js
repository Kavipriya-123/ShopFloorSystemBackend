const express = require("express");
const router = express.Router();

// Import controllers
const getAllQuotations = require("../Controllers/Quotation/getAllQuotations");
const createNewQuotation = require("../Controllers/Quotation/createNewQuotation");
const updateQuotation = require("../Controllers/Quotation/updateQuotation");
const deleteQuotation = require("../Controllers/Quotation/deleteQuotation");
const getQuotationById = require("../Controllers/Quotation/getQuotationById");

// Routes
// Get all quotations with optional filters
router.get("/all", getAllQuotations);

// Get quotation by ID
router.get("/:quotationId", getQuotationById);

// Create new quotation
router.post("/create", createNewQuotation);

// Update quotation
router.put("/:quotationId", updateQuotation);

// Delete quotation
router.delete("/:quotationId", deleteQuotation);

module.exports = router;
