const express = require("express");
const router = express.Router();

// Import controllers
const getAllGRNs = require("../Controllers/Grn/getAllGrns");
const createGRN = require("../Controllers/Grn/createGrn");
const updateGRN = require("../Controllers/Grn/updateGrn");
const deleteGRN = require("../Controllers/Grn/deleteGrn");
const getGRNById = require("../Controllers/Grn/getGrnById");
const getPosBySupplierId = require("../Controllers/Grn/getPosBySupplier");
const getItemsByPO = require('../Controllers/Grn/getItemsByPo');

router.get("/all", getAllGRNs);
router.get("/:id", getGRNById);
router.post("/create", createGRN);
router.put("/:id", updateGRN);
router.delete("/:id", deleteGRN);
router.get("/supplier/:supplierId/pos", getPosBySupplierId);
router.get('/po/:poNo/items', getItemsByPO);

module.exports = router;