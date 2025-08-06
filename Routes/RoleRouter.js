const express = require("express");
const router = express.Router();


  const getAllRoles = require("../Controllers/Role/getAllRole");
  const createNewRole = require("../Controllers/Role/createNewRole"); 
  const updateRole = require("../Controllers/Role/updateRole");
  const deleteRole = require("../Controllers/Role/deleteRole");



router.get("/all", getAllRoles);         
router.post("/add", createNewRole);       
router.put("/:id", updateRole);
router.delete("/:id", deleteRole);

module.exports = router;