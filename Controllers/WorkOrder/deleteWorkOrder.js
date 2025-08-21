"use strict";

// Import necessary models and the sequelize instance for transactions
const { WorkOrders, WorkOrderItem, sequelize } = require("../../ORM/models");

/**
 * Deletes a Work Order and all of its associated Work Order Items.
 * This operation is wrapped in a transaction to ensure atomicity.
 */
const deleteWorkOrder = async (req, res) => {
  // The WorkOrderNo is passed as a URL parameter (e.g., /workorders/WO202508001)
  const { id: workOrderNo } = req.params;

  // Start a managed database transaction.
  const t = await sequelize.transaction();

  try {
    // ## 1. Find the Work Order to Delete
    const workOrder = await WorkOrders.findByPk(workOrderNo, { transaction: t });

    // If the work order doesn't exist, there's nothing to delete.
    if (!workOrder) {
      await t.rollback(); // Rollback the transaction
      return res.status(404).json({
        success: false,
        message: "Work Order not found.",
      });
    }

    // ## 2. Delete Associated Work Order Items
    // This is the cascading delete logic. We remove all children first.
    await WorkOrderItem.destroy({
      where: { WorkOrderId: workOrderNo },
      transaction: t,
    });

    // ## 3. Delete the Main Work Order Record
    // ----------------------------------------
    await workOrder.destroy({ transaction: t });

    // If all operations were successful, commit the transaction.
    await t.commit();

    // ## 4. Send Success Response
    // ----------------------------
    res.status(200).json({
      success: true,
      message: `Work Order ${workOrderNo} and all its items have been deleted successfully.`,
    });

  } catch (error) {
    // If any operation fails, roll back all changes.
    await t.rollback();

    console.error("Error deleting Work Order:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete Work Order due to a server error.",
      error: error.message,
    });
  }
};

module.exports = deleteWorkOrder;