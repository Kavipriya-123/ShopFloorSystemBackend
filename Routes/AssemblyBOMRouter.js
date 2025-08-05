const express = require("express");
const router = express.Router();

const getAllAssemblyBOMs = require("../Controllers/AssemblyBOM/getAllAssemblyBOMs");
const getAssemblyBOMById = require("../Controllers/AssemblyBOM/getAssemblyBOMById");
const createAssemblyBOM = require("../Controllers/AssemblyBOM/createAssemblyBOM");
const updateAssemblyBOM = require("../Controllers/AssemblyBOM/updateAssemblyBOM");
const deleteAssemblyBOM = require("../Controllers/AssemblyBOM/deleteAssemblyBOM");

// GET all Assembly BOMs
router.get("/all", getAllAssemblyBOMs);
// GET Assembly BOM by ID
router.get("/:bomId", getAssemblyBOMById);
// CREATE new Assembly BOM
router.post("/create", createAssemblyBOM);
// UPDATE Assembly BOM
router.put("/:bomId", updateAssemblyBOM);
// DELETE Assembly BOM
router.delete("/:bomId", deleteAssemblyBOM);

module.exports = router;
