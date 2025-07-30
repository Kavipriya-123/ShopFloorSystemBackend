const express = require("express");
const router = express.Router();

router.get("/all", getAllDepartments);
// router.post("/add", createNewDepartment);
// router.put("/:id", updateDepartment);
// router.delete("/:id", deleteDepartment);

module.exports = router;
