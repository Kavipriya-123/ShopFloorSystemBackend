const express = require("express");
const router = express.Router();
const getAllDepartments = require("../Controllers/Department/getAllDepartments");
const createNewDepartment = require("../Controllers/Department/createNewDepartment");

// Get all departments
router.get("/all", getAllDepartments);
router.post("/add", createNewDepartment);
router.put("/:id", updateDepartment);

// TODO: Add handlers for these routes when controllers are ready

// router.delete("/:id", deleteDepartment);

module.exports = router;
