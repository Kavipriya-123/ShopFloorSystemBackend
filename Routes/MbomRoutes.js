const express = require("express");
const router = express.Router();

const getAllMBOMs = require("../Controllers/MBOM/getAllMboms");
const getMBOMById = require("../Controllers/MBOM/getMbomById");
const createMBOM = require("../Controllers/MBOM/createMBOM");
const updateMBOM = require("../Controllers/MBOM/updateMbom");
const deleteMBOM = require("../Controllers/MBOM/deleteMBOM");

// GET all MBOMs
router.get("/all", getAllMBOMs);

// GET MBOM by ID
router.get("/:mbomId", getMBOMById);

// CREATE new MBOM
router.post("/create", createMBOM);

// UPDATE MBOM
router.put("/:mbomId", updateMBOM);

// DELETE MBOM
router.delete("/:mbomId", deleteMBOM);

module.exports = router;
