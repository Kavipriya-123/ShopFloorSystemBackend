const { WorkOrder } = require("../../ORM/models");

const deleteWorkOrder = async (req, res) => {
  try {
    const { workOrderNo } = req.params;

    if (!workOrderNo) {
      return res.status(400).json({
        success: false,
        message: 'Work order number is required'
      });
    }

    const workOrder = await WorkOrder.findByPk(workOrderNo);
    if (!workOrder) {
      return res.status(404).json({
        success: false,
        message: 'Work order not found'
      });
    }

    // Prevent deletion of completed work orders
    if (workOrder.Status === 'Completed') {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete completed work orders'
      });
    }

    await workOrder.destroy();

    res.status(200).json({
      success: true,
      message: 'Work order deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting work order:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete work order',
      error: error.message
    });
  }
};

module.exports = deleteWorkOrder;