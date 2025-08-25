
const express = require('express');
const router = express.Router();

const createAssemblyBOM = require('../Controllers/AssemblyBOM/createAssemblyBOM');
const deleteAssemblyBOM = require('../Controllers/AssemblyBOM/deleteAssemblyBOM');
const getAllAssemblyBOMs = require('../Controllers/AssemblyBOM/getAllAssemblyBOMs');
const getAssemblyBOMById = require('../Controllers/AssemblyBOM/getAssemblyBOMById');
const updateAssemblyBOM = require('../Controllers/AssemblyBOM/updateAssemblyBOM');

router.post('/create', createAssemblyBOM);
router.get('/all', getAllAssemblyBOMs);
router.get('/:bomId', getAssemblyBOMById);
router.put('/:bomId', updateAssemblyBOM);
router.delete('/:bomId', deleteAssemblyBOM);

module.exports = router;