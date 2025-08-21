const express = require("express");
const router = express.Router();

const getAllCustomers = require("../Controllers/Customer/getAllCustomer");
const createNewCustomer = require("../Controllers/Customer/createNewCustomer");
const updateCustomer = require("../Controllers/Customer/updateCustomer");
const deleteCustomer = require("../Controllers/Customer/deleteCustomer");
const getAllPincode = require("../Controllers/Customer/getAllPincode");

// Get all customers
router.get("/all", getAllCustomers);

// Create a new customer
router.post("/add", createNewCustomer);

// Update customer
router.put("/:id", updateCustomer);

// Delete customer
router.delete("/:id", deleteCustomer);

// Get all pincodes
router.get("/pincodes", getAllPincode);

module.exports = router;
