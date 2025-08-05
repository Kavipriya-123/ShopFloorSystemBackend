// const express = require("express");
// const router = express.Router();

// router.get("/all", getAllDepartments);
// // router.post("/add", createNewDepartment);
// // router.put("/:id", updateDepartment);
// // router.delete("/:id", deleteDepartment);

// module.exports = router;





const express = require("express");
const router = express.Router();
const {
  createNewEmployee,
  deleteEmployee,
  getAllEmployees,
  updateEmployee
} = require("../controllers/employeeControllers");

router.get("/all", getAllEmployees);
router.post("/add", createNewEmployee);
router.put("/:id", updateEmployee);
router.delete("/:id", deleteEmployee);

module.exports = router;