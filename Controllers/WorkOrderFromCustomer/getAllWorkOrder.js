const { WorkOrderFromCustomer, Customers, Suppliers, Quotations } = require("../../ORM/models");

const getAllWorkOrdersFromCustomer = async (req, res) => {
  try {
    const workOrders = await WorkOrderFromCustomer.findAll({
      include: [
        {
          model: Customers,
          as: "Customer",
          attributes: ["CustomerId", "CustomerName", "Email", "ContactNumber", "CustomerLocation"]
        },
        {
          model: Suppliers,
          as: "Supplier",
          attributes: ["SupplierId", "SupplierName", "Email", "ContactNumber", "SupplierLocation"]
        },
        {
          model: Quotations,
          as: "Quotation",
          attributes: ["QId"]
        }
      ],
      order: [["CreatedAt", "DESC"]],
    });

    res.status(200).json({
      success: true,
      message: "Work orders fetched successfully",
      count: workOrders.length,
      data: workOrders,
    });
  } catch (error) {
    console.error("Error fetching work orders:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch work orders",
      error: error.message,
    });
  }
};

module.exports = getAllWorkOrdersFromCustomer;