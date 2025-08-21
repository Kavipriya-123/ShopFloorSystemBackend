const express = require("express");
const router = express.Router();

const getWorkOrders = require("../Controllers/WorkOrder/getWorkOrders");
const createWorkOrder = require("../Controllers/WorkOrder/createWorkOrder");
const updateWorkOrder = require("../Controllers/WorkOrder/updateWorkOrder");
const deleteWorkOrder = require("../Controllers/WorkOrder/deleteWorkOrder");

// Get all work orders (with optional filtering)
router.get("/all", getWorkOrders);

// Create a new work order
router.post("/create", createWorkOrder);

// Update work order by WorkOrderNo
router.put("/:id", updateWorkOrder);

// Delete work order by WorkOrderNo
router.delete("/:id", deleteWorkOrder);

module.exports = router;