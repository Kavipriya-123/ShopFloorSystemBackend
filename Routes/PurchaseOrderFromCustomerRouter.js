const express = require("express");
const router = express.Router();

// Import controllers
const getAllPurchaseOrders = require("../Controllers/PurchaseOrderFromCustomer/getAllPurchaseOrders");
const createNewPurchaseOrder = require("../Controllers/PurchaseOrderFromCustomer/createNewPurchaseOrder");
const updatePurchaseOrder = require("../Controllers/PurchaseOrderFromCustomer/updatePurchaseOrder");
const deletePurchaseOrder = require("../Controllers/PurchaseOrderFromCustomer/deletePurchaseOrder");
const getPurchaseOrderById = require("../Controllers/PurchaseOrderFromCustomer/getPurchaseOrderById");

// Routes
// Get all purchase orders with optional filters
router.get("/all", getAllPurchaseOrders);

// Get purchase order by ID
router.get("/:purchaseOrderId", getPurchaseOrderById);

// Create new purchase order
router.post("/create", createNewPurchaseOrder);

// Update purchase order
router.put("/:purchaseOrderId", updatePurchaseOrder);

// Delete purchase order
router.delete("/:purchaseOrderId", deletePurchaseOrder);

module.exports = router;
