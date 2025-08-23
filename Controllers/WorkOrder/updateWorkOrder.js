"use strict";

// Import necessary models and the sequelize instance for transactions
const { WorkOrders, WorkOrderItem, sequelize } = require("../../ORM/models");

/**
 * Updates an existing Work Order and its associated line items.
 * It correctly routes the purchase order ID to the appropriate foreign key
 * column based on the TypeOfWorkOrder.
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

    // ## 2. Prepare Data for Update (CORRECTED LOGIC)
    // --------------------------------------------------
    // This block mirrors the logic from the create controller to ensure
    // the purchase order ID is assigned to the correct column.

    // Consolidate the purchase order ID from either possible key in the request body.
    const poId = workOrderData.purchaseOrderId || workOrderData.PurchaseOrderId;
    
    // Determine the final TypeOfWorkOrder. Use the new one if provided, otherwise keep the existing one.
    const typeOfWorkOrder = workOrderData.TypeOfWorkOrder || workOrder.TypeOfWorkOrder;

    // Create a clean data object for the update.
    const dataToUpdate = { ...workOrderData };
    delete dataToUpdate.purchaseOrderId; 
    delete dataToUpdate.PurchaseOrderId;

    // Check if a purchase order ID was part of the update request.
    const poIdWasSent = workOrderData.hasOwnProperty('purchaseOrderId') || workOrderData.hasOwnProperty('PurchaseOrderId');

    if (poIdWasSent) {
        if (poId) {
            // If an ID is provided, route it based on the work order type.
            if (typeOfWorkOrder === 'Service') {
                dataToUpdate.PurchaseOrderFromCustomerId = poId;
                dataToUpdate.PurchaseOrderId = null; // Ensure the other FK is null
            } else { // 'Manufacturing' or other types
                dataToUpdate.PurchaseOrderId = poId;
                dataToUpdate.PurchaseOrderFromCustomerId = null; // Ensure the other FK is null
            }
        } else {
            // If an empty/null ID was sent, clear both associations.
            dataToUpdate.PurchaseOrderId = null;
            dataToUpdate.PurchaseOrderFromCustomerId = null;
        }
    }

    // Step 3: Update the main Work Order record
    await workOrder.update(dataToUpdate, { transaction: t });

    // Step 4: Replace the existing line items
    if (items && Array.isArray(items)) {
        // First, delete all existing items for this work order.
        await WorkOrderItem.destroy({
            where: { WorkOrderId: workOrderNo },
            transaction: t,
        });

        // Then, if new items are provided, create them.
        if (items.length > 0) {
            const workOrderItemsData = items.map((item) => {
                if (!item.Description || item.Quantity == null || item.Rate == null || item.Amount == null) {
                    throw new Error("Each item must have Description, Quantity, Rate, and Amount.");
                }
                return {
                    ...item,
                    WorkOrderId: workOrderNo,
                    // Use the original creator's ID from the existing work order record
                    CreatedBy: workOrder.CreatedBy, 
                };
            });

            await WorkOrderItem.bulkCreate(workOrderItemsData, {
                transaction: t,
                validate: true,
            });
        }
    }

    // If all steps succeed, commit the transaction
    await t.commit();

    res.status(200).json({
      success: true,
      message: "Work Order updated successfully!",
      data: workOrder, // Return the updated work order
    });

  } catch (error) {
    // If any step fails, roll back all changes
    await t.rollback();

    console.error("Error updating Work Order:", error);

    if (error.name === 'SequelizeForeignKeyConstraintError') {
      return res.status(400).json({
        success: false,
        message: `Foreign Key Constraint Error: The provided ID for '${error.fields[0]}' does not exist in the referenced '${error.table}' table.`,
        error: error.message
      });
    }
    
    res.status(500).json({
      success: false,
      message: "Failed to update Work Order due to a server error.",
      error: error.message,
    });
  }
};

module.exports = updateWorkOrder;
