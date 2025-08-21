"use strict";

// Import necessary models
const { WorkOrders,WorkOrderItem, Products, Customers } = require("../../ORM/models");

/**
 * Retrieves all Work Orders from the database, including associated
 * Product and Customer information needed for the frontend display.
 */
const getAllWorkOrders = async (req, res) => {
  try {
    const workOrders = await WorkOrders.findAll({
      // Eager loading: Include associated models in the query
      // This is essential for your frontend grid which uses 'Product.Name' and 'Customer.CustomerName'
      include: [
        {
          model: Products,
          as: "Product", // This 'as' alias must match the one in your WorkOrders model association
          attributes: ["Name"], // We only need the product name for the grid
        },
        {
          model: Customers,
          as: "Customer", // This 'as' alias must match the one in your model
          attributes: ["CustomerName"], // We only need the customer name
        },
        {
          model: WorkOrderItem,
          as: "items", // This alias must match the 'hasMany' association in your WorkOrders model
        }
      ],
      // Optional: Order the results, e.g., by the most recently created
      order: [["CreatedAt", "DESC"]],
    });

    // ## 2. Send Success Response
    // ----------------------------
    res.status(200).json({
      success: true,
      message: "Work Orders retrieved successfully",
      count: workOrders.length,
      data: workOrders,
    });
    
  } catch (error) {
    // ## 3. Handle Errors
    // --------------------
    console.error("Error fetching Work Orders:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve Work Orders due to a server error.",
      error: error.message,
    });
  }
};

module.exports = getAllWorkOrders;