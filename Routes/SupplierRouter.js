const express = require("express");
const router = express.Router();

// Import controller functions
const getAllSuppliers = require("../Controllers/Supplier/getAllSupplier");
const createSupplier = require("../Controllers/Supplier/createSupplier");
const updateSupplier = require("../Controllers/Supplier/updateSupplier");
const deleteSupplier = require("../Controllers/Supplier/deleteSupplier");

// Define routes
router.get("/all", getAllSuppliers);         // GET all suppliers
router.post("/add", createSupplier);         // CREATE new supplier
router.put("/:id", updateSupplier);          // UPDATE supplier
router.delete("/:id", deleteSupplier);       // DELETE supplier

module.exports = router;