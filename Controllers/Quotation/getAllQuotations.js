const {
  Quotations,
  Customers,
  Suppliers,
  Enquiries,
  Employees,
} = require("../../ORM/models");
const { Op } = require("sequelize");

const getAllQuotations = async (req, res) => {
  try {
    const { customerId, supplierId, dealStatus, orderConfirmation } = req.query;

    // Build filter dynamically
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

    // Fetch quotations with related information
    const quotations = await Quotations.findAll({
      where,
      order: [["CreatedAt", "DESC"]],
      attributes: {
        include: ["ShippingAddress"],
      },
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
          attributes: [
            "SupplierId",
            "SupplierName",
            "SupplierLocation",
            "ContactNumber",
            "Email",
          ],
          required: false,
        },
        {
          model: Enquiries,
          as: "Enquiry",
          attributes: ["EnquiryNumber", "Date", "ProductDescription"],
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
      message: "Quotations retrieved successfully",
      data: quotations,
      count: quotations.length,
      filters: {
        customerId,
        supplierId,
        dealStatus,
        orderConfirmation,
      },
    });
  } catch (error) {
    console.error("Error fetching quotations:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve quotations",
      error: error.message,
    });
  }
};

module.exports = getAllQuotations;
