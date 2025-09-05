const express = require("express");
const router = express.Router();
const deleteWorkOrderFromCustomer = require("../Controllers/WorkOrderFromCustomer/deleteWorkOrder");
const getWorkOrdersFromCustomer = require("../Controllers/WorkOrderFromCustomer/getAllWorkOrder");
const createWorkOrderFromCustomer = require("../Controllers/WorkOrderFromCustomer/createNewWorkOrder");
const updateWorkOrderFromCustomer = require("../Controllers/WorkOrderFromCustomer/updateWorkOrder");

// Get all work orders from customers (with optional filtering)
router.get("/all", getWorkOrdersFromCustomer);  
// Create a new work order from customer
router.post("/create", createWorkOrderFromCustomer);        
// Update work order from customer by WorkOrderNo
router.put("/:id", updateWorkOrderFromCustomer);
// Delete work order from customer by WorkOrderNo
router.delete("/:id", deleteWorkOrderFromCustomer);
module.exports = router;