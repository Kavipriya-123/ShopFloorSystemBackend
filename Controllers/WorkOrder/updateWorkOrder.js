const { WorkOrder } = require('../../ORM/models');

const updateWorkOrder = async (req, res) => {
  try {
    const { workOrderNo } = req.params;
    const updateData = req.body;

    // Remove fields that shouldn't be updated
    delete updateData.WorkOrderNo;
    delete updateData.CreatedAt;
    delete updateData.CreatedBy;

    // Find and update the work order
    const [updatedCount, updatedWorkOrders] = await WorkOrder.update(
      updateData,
      {
        where: { WorkOrderNo: workOrderNo },
        returning: true, // Return the updated record
        individualHooks: true // Run validations
      }
    );

    if (updatedCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'Work order not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Work order updated successfully',
      data: updatedWorkOrders[0]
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