const express = require('express');
const router = express.Router();


const getAllProcesses = require("../Controllers/Process/getAllProcess");

router.get("/all", getAllProcesses);

module.exports = router;