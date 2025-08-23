"use strict";

// Import necessary models and the sequelize instance for transactions
const { WorkOrders, WorkOrderItem, sequelize } = require("../../ORM/models");

/**
 * Creates a new Work Order and its associated line items.
 * It now correctly routes the purchase order ID to either 'PurchaseOrderId'
 * or 'PurchaseOrderFromCustomerId' based on the 'TypeOfWorkOrder'.
 */
const createWorkOrder = async (req, res) => {
  const t = await sequelize.transaction();

  try {
    const { items, ...workOrderData } = req.body;

    // Destructure all fields from the main work order data
    const {
      TypeOfWorkOrder,
      ProductId,
      CustomerId,
      StartDate,
      EndDate,
      CreatedBy,
      // Assume the client sends a single field for the PO ID, e.g., 'purchaseOrderId'
      PurchaseOrderId 
    } = workOrderData;

    const purchaseOrderId = PurchaseOrderId; // Temporary field from client

    // ## 1. Validation Logic (No changes needed here)
    // ------------------------------------------------
    if (!TypeOfWorkOrder || !CustomerId || !StartDate || !EndDate || !CreatedBy) {
      await t.rollback();
      return res.status(400).json({
        success: false,
        message: "Required fields are missing: TypeOfWorkOrder, CustomerId, StartDate, EndDate, CreatedBy.",
      });
    }

    if (TypeOfWorkOrder === 'Manufacturing' && !ProductId) {
      await t.rollback();
      return res.status(400).json({
        success: false,
        message: "A ProductId is required for 'Manufacturing' work orders.",
      });
    }
    
    if (!items || !Array.isArray(items) || items.length === 0) {
      await t.rollback();
      return res.status(400).json({
        success: false,
        message: "Work Order must have at least one item.",
      });
    }

    // ## 2. Prepare Data for Creation (NEW LOGIC)
    // ---------------------------------------------
    // This block correctly assigns the incoming purchaseOrderId to the right database column.
    const dataToCreate = { ...workOrderData };
    delete dataToCreate.purchaseOrderId; // Remove the temporary field before creation

    if (purchaseOrderId) {
      if (TypeOfWorkOrder === 'Service') {
        dataToCreate.PurchaseOrderFromCustomerId = purchaseOrderId;
        dataToCreate.PurchaseOrderId = null; // Ensure the other FK is null
      } else { // Default case for 'Manufacturing' and any other types
        dataToCreate.PurchaseOrderId = purchaseOrderId;
        dataToCreate.PurchaseOrderFromCustomerId = null; // Ensure the other FK is null
      }
    }
    
    // ## 3. Create the Main Work Order
    // ---------------------------------
    // We now use the 'dataToCreate' object which has the correctly assigned FK.
    // The 'beforeCreate' hook will still generate the 'WorkOrderNo' automatically.
    const newWorkOrder = await WorkOrders.create(dataToCreate, {
      transaction: t,
    });

    // ## 4. Prepare and Create Work Order Items (No changes needed here)
    // -----------------------------------------------------------------
    const workOrderItemsData = items.map((item) => {
      if (!item.Description || item.Quantity == null || item.Rate == null || item.Amount == null) {
          throw new Error("Each item must have Description, Quantity, Rate, and Amount.");
      }
      return {
        ...item,
        WorkOrderId: newWorkOrder.WorkOrderNo,
        CreatedBy: CreatedBy,
      };
    });

    const createdItems = await WorkOrderItem.bulkCreate(workOrderItemsData, {
      transaction: t,
      validate: true,
    });

    // If successful, commit the transaction.
    await t.commit();

    // ## 5. Send Success Response (No changes needed here)
    // -----------------------------------------------------
    res.status(201).json({
      success: true,
      message: "Work Order and items created successfully!",
      data: {
        workOrder: newWorkOrder,
        workOrderItems: createdItems,
      },
    });

  } catch (error) {
    // If any error occurred, roll back all changes.
    await t.rollback();
    console.error("Error creating Work Order:", error);

    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({
        success: false,
        message: "Validation Error",
        error: error.errors.map(e => e.message).join(', ')
      });
    }
    
    if(error.message.includes("Each item must have")){
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }

    res.status(500).json({
      success: false,
      message: "Failed to create Work Order due to a server error.",
      error: error.message,
    });
  }
};

module.exports = createWorkOrder;
