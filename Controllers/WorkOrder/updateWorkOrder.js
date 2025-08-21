"use strict";

// Import necessary models and the sequelize instance for transactions
const { WorkOrders, WorkOrderItem, sequelize } = require("../../ORM/models");

/**
 * Updates an existing Work Order and its associated line items.
 * It uses a transaction to ensure all or no changes are saved.
 */
const updateWorkOrder = async (req, res) => {
  const { id: workOrderNo } = req.params;
  const t = await sequelize.transaction();

  try {
    const { items, ...workOrderData } = req.body;

    // Step 1: Find the Work Order to update
    const workOrder = await WorkOrders.findByPk(workOrderNo, { transaction: t, lock: true });

    if (!workOrder) {
      await t.rollback();
      return res.status(404).json({
        success: false,
        message: "Work Order not found.",
      });
    }

    // Step 2: Update the main Work Order record
    await workOrder.update(workOrderData, { transaction: t });

    // Step 3: Delete ALL existing line items for this work order
    await WorkOrderItem.destroy({
      where: { WorkOrderId: workOrderNo },
      transaction: t,
    });

    // Step 4: Bulk-Create the New Set of Line Items
    if (items && Array.isArray(items) && items.length > 0) {
      
      const workOrderItemsData = items.map((item) => ({
        ...item,
        WorkOrderId: workOrderNo,
        // *** This is the critical fix ***
        CreatedBy: workOrderData.CreatedBy, 
      }));

      await WorkOrderItem.bulkCreate(workOrderItemsData, {
        transaction: t,
        validate: true,
      });
    }

    // If all steps succeed, commit the transaction
    await t.commit();

    res.status(200).json({
      success: true,
      message: "Work Order updated successfully!",
    });

  } catch (error) {
    // If any step fails, roll back all changes
    await t.rollback();

    console.error("Error updating Work Order:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update Work Order due to a server error.",
      error: error.message,
    });
  }
};

module.exports = updateWorkOrder;