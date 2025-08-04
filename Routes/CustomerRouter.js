const express = require("express");
const router = express.Router();

const getAllCustomers = require("../Controllers/Customer/getAllCustomer");
const createNewCustomer = require("../Controllers/Customer/createNewCustomer");
const updateCustomer = require("../Controllers/Customer/updateCustomer");
const deleteCustomer = require("../Controllers/Customer/deleteCustomer");

// Get all customers
router.get("/all", getAllCustomers);

// Create a new customer
router.post("/add", createNewCustomer);

// Update customer
router.put("/:id", updateCustomer);

// Delete customer
router.delete("/:id", deleteCustomer);

module.exports = router;
