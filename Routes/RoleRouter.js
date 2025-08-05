// const express = require("express");
// const router = express.Router();

// router.get();
// router.post();
// router.put();
// router.delete();

// module.exports = router;


const express = require("express");
const router = express.Router();
const {
  createNewRole,
  deleteRole,
  getAllRoles,
  updateRole,
} = require("../controllers/roleControllers");

router.get("/", getAllRoles);
router.post("/", createNewRole);
router.put("/:id", updateRole);
router.delete("/:id", deleteRole);

module.exports = router;