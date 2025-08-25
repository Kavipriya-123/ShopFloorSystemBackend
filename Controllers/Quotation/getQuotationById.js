const {
  Quotations,
  Customers,
  Suppliers,
  Enquiries,
  Employees,
} = require("../../ORM/models");

const getQuotationById = async (req, res) => {
  try {
    const { quotationId } = req.params;

    // Validate quotation ID
    if (!quotationId) {
      return res.status(400).json({
        success: false,
        message: "Quotation ID is required",
      });
    }

    // Fetch quotation with details
    const quotation = await Quotations.findByPk(quotationId, {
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
        },
        {
          model: Enquiries,
          as: "Enquiry",
          attributes: ["EnquiryNumber", "Date", "ProductDescription"],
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
    });

    if (!quotation) {
      return res.status(404).json({
        success: false,
        message: "Quotation not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Quotation fetched successfully",
      data: quotation,
    });
  } catch (error) {
    console.error("Error fetching quotation:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch quotation",
      error: error.message,
    });
  }
};

module.exports = getQuotationById;
