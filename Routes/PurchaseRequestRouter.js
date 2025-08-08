const express = require("express");
const router = express.Router();

// Import controller functions
const createPurchaseRequest = require("../Controllers/PurchaseRequest/createPurchaseRequest");
const getAllPurchaseRequests = require("../Controllers/PurchaseRequest/getAllPurchaseRequest");
const getPurchaseRequestById = require("../Controllers/PurchaseRequest/getPurchaseRequestById");
const updatePurchaseRequest = require("../Controllers/PurchaseRequest/updatePurchaseRequest");
const deletePurchaseRequest = require("../Controllers/PurchaseRequest/deletePurchaseRequest");

// Define routes
router.post("/add", createPurchaseRequest);               // CREATE new purchase request
router.get("/", getAllPurchaseRequests);              // GET all purchase requests
router.get("/:PrfId", getPurchaseRequestById);        // GET single purchase request by ID
router.put("/:PrfId", updatePurchaseRequest);        // UPDATE purchase request
router.delete("/:PrfId", deletePurchaseRequest);     // DELETE purchase request

module.exports = router;