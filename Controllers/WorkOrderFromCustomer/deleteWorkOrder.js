const { WorkOrderFromCustomer } = require("../../ORM/models");

const deleteWorkOrderFromCustomer = async (req, res) => {
  try {
    const { id } = req.params;

    const workOrder = await WorkOrderFromCustomer.findByPk(id);
    if (!workOrder) {
      return res.status(404).json({
        success: false,
        message: "Work order not found",
      });
    }

    await workOrder.destroy();

    res.status(200).json({
      success: true,
      message: "Work order deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting work order:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete work order",
      error: error.message,
    });
  }
};

module.exports = deleteWorkOrderFromCustomer;