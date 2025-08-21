const {
  PurchaseOrderFromCustomer,
  Customers,
  Suppliers,
  Quotations,
  Employees,
} = require("../../ORM/models");

const getPurchaseOrderById = async (req, res) => {
  try {
    const { purchaseOrderId } = req.params;

    // Validate purchase order ID
    if (!purchaseOrderId) {
      return res.status(400).json({
        success: false,
        message: "Purchase Order ID is required",
      });
    }

    // Fetch purchase order with details
    const purchaseOrder = await PurchaseOrderFromCustomer.findByPk(
      purchaseOrderId,
      {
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
          },
          {
            model: Suppliers,
            as: "Supplier",
            attributes: ["SupplierId", "SupplierName"],
          },
          {
            model: Quotations,
            as: "Quotation",
            attributes: ["QId", "GrandTotal", "Comments"],
          },
          {
            model: Employees,
            as: "DealOwnerEmployee",
            attributes: ["EmployeesId", "Name", "Email"],
          },
          {
            model: Employees,
            as: "Creator",
            attributes: ["EmployeesId", "Name", "Email"],
          },
        ],
      }
    );

    if (!purchaseOrder) {
      return res.status(404).json({
        success: false,
        message: "Purchase order not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Purchase order fetched successfully",
      data: purchaseOrder,
    });
  } catch (error) {
    console.error("Error fetching purchase order:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch purchase order",
      error: error.message,
    });
  }
};

module.exports = getPurchaseOrderById;
