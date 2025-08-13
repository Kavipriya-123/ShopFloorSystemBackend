const express = require("express");
const router = express.Router();

// Import controllers
const getAllItems = require("../Controllers/Item/getAllItems");
const createNewItem = require("../Controllers/Item/createNewItem");
const updateItem = require("../Controllers/Item/updateItem");
const deleteItem = require("../Controllers/Item/deleteItem");
const getItemById = require("../Controllers/Item/getItemById");

// Routes
// Get all items with optional filters
router.get("/all", getAllItems);

// Get item by ID
router.get("/:itemId", getItemById);

// Create new item
router.post("/create", createNewItem);

// Update item
router.put("/:itemId", updateItem);

// Delete item
router.delete("/:itemId", deleteItem);

module.exports = router;
