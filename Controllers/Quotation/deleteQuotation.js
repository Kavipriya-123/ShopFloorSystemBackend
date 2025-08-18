const {
  Quotations,
  Customers,
  Suppliers,
  Enquiries,
  Employees,
} = require("../../ORM/models");

const deleteQuotation = async (req, res) => {
  try {
    const { quotationId } = req.params;

    // Validate quotation ID
    if (!quotationId) {
      return res.status(400).json({
        success: false,
        message: "Quotation ID is required",
      });
    }

    // Check if quotation exists and get details before deletion
    const existingQuotation = await Quotations.findByPk(quotationId, {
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

    if (!existingQuotation) {
      return res.status(404).json({
        success: false,
        message: "Quotation not found",
      });
    }

    // Store quotation info before deletion for response
    const quotationInfo = {
      QId: existingQuotation.QId,
      CustomerId: existingQuotation.CustomerId,
      SupplierId: existingQuotation.SupplierId,
      EnquiryId: existingQuotation.EnquiryId,
      GrandTotal: existingQuotation.GrandTotal,
      TaxAmount: existingQuotation.TaxAmount,
      OrderConfirmation: existingQuotation.OrderConfirmation,
      DealStatus: existingQuotation.DealStatus,
      Customer: existingQuotation.Customer,
      Supplier: existingQuotation.Supplier,
      Enquiry: existingQuotation.Enquiry,
      DealOwnerEmployee: existingQuotation.DealOwnerEmployee,
      Creator: existingQuotation.Creator,
    };

    // Delete the quotation
    const deletedCount = await Quotations.destroy({
      where: { QId: quotationId },
    });

    if (deletedCount === 0) {
      return res.status(500).json({
        success: false,
        message: "Failed to delete quotation",
      });
    }

    res.status(200).json({
      success: true,
      message: "Quotation deleted successfully",
      data: {
        deletedQuotation: quotationInfo,
        deletedAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("Error deleting quotation:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete quotation",
      error: error.message,
    });
  }
};

module.exports = deleteQuotation;
