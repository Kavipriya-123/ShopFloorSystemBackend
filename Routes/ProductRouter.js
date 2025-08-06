const express = require("express");
const router = express.Router();

const getAllProducts = require("../Controllers/Product/getAllProducts");
const getProductById = require("../Controllers/Product/getProductById");
const createProduct = require("../Controllers/Product/createProduct");
const deleteProduct = require("../Controllers/Product/deleteProduct");
const updateProduct = require("../Controllers/Product/updateProduct");

// GET all products
router.get("/all", getAllProducts);
// GET product by ID
router.get("/:productId", getProductById);
// CREATE a new product
router.post("/create", createProduct);
// DELETE a product by ID
router.delete("/:productId", deleteProduct);
// UPDATE a product by ID
router.put("/:productId", updateProduct);

module.exports = router;
