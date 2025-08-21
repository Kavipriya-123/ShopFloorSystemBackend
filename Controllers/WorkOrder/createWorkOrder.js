"use strict";

// Import necessary models and the sequelize instance for transactions
const { WorkOrders, WorkOrderItem, sequelize } = require("../../ORM/models");

/**
 * Creates a new Work Order and its associated line items.
 * Validates that ProductId is present only for 'Manufacturing' type work orders.
 */
const createWorkOrder = async (req, res) => {
  const t = await sequelize.transaction();

  try {
    const { items, ...workOrderData } = req.body;
    
    // Destructure all fields needed for validation
    const {
      TypeOfWorkOrder,
      ProductId,
      CustomerId,
      StartDate,
      EndDate,
      CreatedBy,
    } = workOrderData;

    // ## 1. Modified Validation Logic
    // -------------------------------
    // Basic fields that are always required
    if (!TypeOfWorkOrder || !CustomerId || !StartDate || !EndDate || !CreatedBy) {
      await t.rollback();
      return res.status(400).json({
        success: false,
        message: "Required fields are missing: TypeOfWorkOrder, CustomerId, StartDate, EndDate, CreatedBy.",
      });
    }

    // Conditional validation for ProductId based on the TypeOfWorkOrder
    if (TypeOfWorkOrder === 'Manufacturing' && !ProductId) {
      await t.rollback();
      return res.status(400).json({
        success: false,
        message: "A ProductId is required for 'Manufacturing' work orders.",
      });
    }
    
    // Item validation remains the same
    if (!items || !Array.isArray(items) || items.length === 0) {
      await t.rollback();
      return res.status(400).json({
        success: false,
        message: "Work Order must have at least one item.",
      });
    }

    // ## 2. Create the Main Work Order
    // The 'beforeCreate' hook in your model will automatically generate the 'WorkOrderNo'.
    const newWorkOrder = await WorkOrders.create(workOrderData, {
      transaction: t,
    });

    // ## 3. Prepare and Create Work Order Items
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

    // ## 4. Send Success Response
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