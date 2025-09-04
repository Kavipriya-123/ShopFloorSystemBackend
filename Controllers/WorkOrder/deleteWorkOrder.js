const { WorkOrder } = require('../../ORM/models');

const deleteWorkOrder = async (req, res) => {
  try {
    const { workOrderNo } = req.params;

    // Find and delete the work order
    const deletedCount = await WorkOrder.destroy({
      where: { WorkOrderNo: workOrderNo }
    });

    if (deletedCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'Work order not found'
      });
    }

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