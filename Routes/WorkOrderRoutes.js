const express = require('express');
const router = express.Router();
const workOrderController = require('../controllers/WorkOrderController');

// Work Order routes
router.route('/')
  .post(workOrderController.createWorkOrder)
  .get(workOrderController.getWorkOrders);

// Statistics route (keep this before the /:wo_no route)
router.get('/stats', workOrderController.getWorkOrderStats);

// Search route (add this if you're using the search functionality)
router.get('/search', workOrderController.searchWorkOrders);

// Single work order routes
router.route('/:wo_no')
  .get(workOrderController.getWorkOrder)
  .put(workOrderController.updateWorkOrder)
  .delete(workOrderController.deleteWorkOrder);

module.exports = router;