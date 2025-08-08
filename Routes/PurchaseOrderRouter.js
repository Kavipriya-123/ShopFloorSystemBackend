const express = require("express");
const router = express.Router();

// Import controller functions
const createPurchaseOrder = require("../Controllers/PurchaseOrder/createPurchaseOrder");
const getAllPurchaseOrders = require("../Controllers/PurchaseOrder/getAllPurchaseOrder");
const getPurchaseOrderById = require("../Controllers/PurchaseOrder/getPurchaseOrderById");
const updatePurchaseOrder = require("../Controllers/PurchaseOrder/updatePurchaseOrder");
const deletePurchaseOrder = require("../Controllers/PurchaseOrder/deletePurchaseOrder");

// Define routes
router.post("/add", createPurchaseOrder);               // CREATE new purchase order
router.get("/", getAllPurchaseOrders);              // GET all purchase orders
router.get("/:PurchaseOrderNo", getPurchaseOrderById); // GET single purchase order by ID
router.put("/:PurchaseOrderNo", updatePurchaseOrder); // UPDATE purchase order
router.delete("/:PurchaseOrderNo", deletePurchaseOrder); // DELETE purchase order

module.exports = router;