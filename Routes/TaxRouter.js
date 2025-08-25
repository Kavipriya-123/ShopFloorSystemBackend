const express = require("express");
const router = express.Router();

const getAllTax = require("../Controllers/Tax/getAllTax");
const getTaxById = require("../Controllers/Tax/getTaxById");
const createTax = require("../Controllers/Tax/createTax");
const updateTax = require("../Controllers/Tax/updateTax");
const deleteTax = require("../Controllers/Tax/deleteTax");

// Get all tax records
router.get("/all", getAllTax);

// Get tax by ID
router.get("/:taxId", getTaxById);

// Create new tax record
router.post("/create", createTax);

// Update tax record
router.put("/:taxId", updateTax);

// Delete tax record
router.delete("/:taxId", deleteTax);

module.exports = router;
