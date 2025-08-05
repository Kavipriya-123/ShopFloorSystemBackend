const express = require("express");
const router = express.Router();

const getAllEmployee = require("../Controllers/Employee/getAllEmployee");
const createNewEmployee = require("../Controllers/Employee/createNewEmployee"); 
const updateEmployee = require("../Controllers/Employee/updateEmployee");
const deleteEmployee = require("../Controllers/Employee/deleteEmployee");


router.get("/all", getAllEmployee);
router.post("/add", createNewEmployee);
router.put("/:id", updateEmployee);
router.delete("/:id", deleteEmployee);

module.exports = router;