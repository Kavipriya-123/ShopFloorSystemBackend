const express = require("express");
const router = express.Router();
const getAllDepartments = require("../Controllers/Department/getAllDepartments");
const createNewDepartment = require("../Controllers/Department/createNewDepartment");
const updateDepartment = require("../Controllers/Department/updateDepartment");
const deleteDepartment = require("../Controllers/Department/deleteDepartment");

// Get all departments
router.get("/all", getAllDepartments);
router.post("/add", createNewDepartment);
router.put("/:id", updateDepartment);
router.delete("/:id", deleteDepartment);

// TODO: Add handlers for these routes when controllers are ready

module.exports = router;
