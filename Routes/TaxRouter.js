const express = require("express");
const router = express.Router();

// Import Tax controllers
const createNewTax = require("../Controllers/Tax/createNewTax");
const getAllTax = require("../Controllers/Tax/getAllTax");
const getTaxById = require("../Controllers/Tax/getTaxById");
const updateTax = require("../Controllers/Tax/updateTax");
const deleteTax = require("../Controllers/Tax/deleteTax");

// Tax routes
router.post("/create", createNewTax);
router.get("/getAll", getAllTax);
router.get("/get/:id", getTaxById);
router.put("/update/:id", updateTax);
router.delete("/delete/:id", deleteTax);

module.exports = router;
