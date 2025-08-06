const { WorkOrder } = require("../../ORM/models");

const updateWorkOrder = async (req, res) => {
  try {
    const { workOrderNo } = req.params;
    const updateData = req.body;

    if (!workOrderNo) {
      return res.status(400).json({
        success: false,
        message: 'Work order number is required'
      });
    }

    // Validate end date if provided
    if (updateData.EndDate && updateData.StartDate) {
      if (new Date(updateData.EndDate) <= new Date(updateData.StartDate)) {
        return res.status(400).json({
          success: false,
          message: 'End date must be after start date'
        });
      }
    }

    // Find existing work order
    const existingWorkOrder = await WorkOrder.findByPk(workOrderNo);
    if (!existingWorkOrder) {
      return res.status(404).json({
        success: false,
        message: 'Work order not found'
      });
    }

    // Update work order
    const updatedWorkOrder = await existingWorkOrder.update({
      ...updateData,
      UpdatedBy: req.body.UpdatedBy || existingWorkOrder.UpdatedBy
    });

    res.status(200).json({
      success: true,
      message: 'Work order updated successfully',
      data: updatedWorkOrder
    });
  } catch (error) {
    console.error('Error updating work order:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update work order',
      error: error.message
    });
  }
};

module.exports = updateWorkOrder;