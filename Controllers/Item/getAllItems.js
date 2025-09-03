const {
  Items,
  Quotations,
  PurchaseOrderFromCustomer,
  PurchaseOrderToSuplier,
  Departments,
  Tax,
} = require("../../ORM/models");
const { Op } = require("sequelize");

const getAllItems = async (req, res) => {
  try {
    const { quotationId, type, departmentId, location } = req.query;

    // Build filter dynamically
    const where = {};

    if (quotationId) {
      where.QuotationId = quotationId;
    }

    if (type) {
      where.Type = type;
    }

    if (departmentId) {
      where.DepartmentId = departmentId;
    }

    if (location) {
      where.Location = {
        [Op.like]: `%${location}%`,
      };
    }

    // Fetch items with related information
    const items = await Items.findAll({
      where,
      order: [["ItemId", "ASC"]],
      include: [
        {
          model: Tax,
          as: "Tax",
          attributes: ["Id", "SGST", "CGST"],
          required: false,
        },
        {
          model: Departments,
          as: "Department",
          attributes: ["DepartmentsId", "Name"],
          required: false,
        },
        {
          model: Quotations,
          as: "Quotation",
          attributes: ["QId", "CustomerId", "GrandTotal", "DealStatus"],
          required: false,
        },
        {
          model: PurchaseOrderFromCustomer,
          as: "Purchase Order From Customer",
          attributes: [
            "PoId",
            "CustomerId",
            "SupplierId",
            "GrandTotal",
            "DealStatus",
            "OrderConfirmation",
          ],
          required: false,
        },
        {
          model: PurchaseOrderToSuplier,
          as: "Purchase Order To Supplier",
          attributes: ["PoId", "SupplierId", "GrandTotal", "DealStatus"],
          required: false,
        },
      ],
    });

    res.status(200).json({
      success: true,
      message: "Items retrieved successfully",
      data: items,
      count: items.length,
      filters: {
        quotationId,
        type,
        departmentId,
        location,
      },
    });
  } catch (error) {
    console.error("Error fetching items:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve items",
      error: error.message,
    });
  }
};

module.exports = getAllItems;
