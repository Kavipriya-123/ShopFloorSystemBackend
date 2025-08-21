const {
  PurchaseOrderFromCustomer,
  Customers,
  Suppliers,
  Quotations,
  Employees,
} = require("../../ORM/models");

const getAllPurchaseOrders = async (req, res) => {
  try {
    const { customerId, supplierId, dealStatus, orderConfirmation } = req.query;

    // Build where clause dynamically based on query parameters
    const where = {};

    if (customerId) {
      where.CustomerId = customerId;
    }

    if (supplierId) {
      where.SupplierId = supplierId;
    }

    if (dealStatus) {
      where.DealStatus = dealStatus;
    }

    if (orderConfirmation) {
      where.OrderConfirmation = orderConfirmation;
    }

    // Fetch purchase orders with related information
    const purchaseOrders = await PurchaseOrderFromCustomer.findAll({
      where,
      order: [["CreatedAt", "DESC"]],
      include: [
        {
          model: Customers,
          as: "Customer",
          attributes: [
            "CustomerId",
            "CustomerName",
            "CustomerLocation",
            "ContactNumber",
            "Email",
          ],
          required: false,
        },
        {
          model: Suppliers,
          as: "Supplier",
          attributes: ["SupplierId", "SupplierName"],
          required: false,
        },
        {
          model: Quotations,
          as: "Quotation",
          attributes: ["QId", "GrandTotal"],
          required: false,
        },
        {
          model: Employees,
          as: "DealOwnerEmployee",
          attributes: ["EmployeesId", "Name", "Email"],
          required: false,
        },
        {
          model: Employees,
          as: "Creator",
          attributes: ["EmployeesId", "Name", "Email"],
          required: false,
        },
      ],
    });

    res.status(200).json({
      success: true,
      message: "Purchase orders retrieved successfully",
      data: purchaseOrders,
    });
  } catch (error) {
    console.error("Error fetching purchase orders:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch purchase orders",
      error: error.message,
    });
  }
};

module.exports = getAllPurchaseOrders;
