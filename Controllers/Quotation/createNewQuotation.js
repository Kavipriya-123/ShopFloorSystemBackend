const {
  Quotations,
  Employees,
  Customers,
  Suppliers,
  Enquiries,
} = require("../../ORM/models");

const createNewQuotation = async (req, res) => {
  try {
    const {
      QId,
      CustomerId,
      SupplierId,
      EnquiryId,
      Comments,
      Attachments,
      EmailRecipient,
      Signature,
      TermsAndConditions,
      GrandTotal,
      TaxAmount,
      OrderConfirmation,
      DealStatus,
      DealOwner,
      CreatedBy,
      ShippingAddress,
    } = req.body;

    // Validate required fields
    if (!QId) {
      return res.status(400).json({
        success: false,
        message: "Quotation ID is required",
      });
    }

    if (!CustomerId) {
      return res.status(400).json({
        success: false,
        message: "Customer ID is required",
      });
    }

    if (!SupplierId) {
      return res.status(400).json({
        success: false,
        message: "Supplier ID is required",
      });
    }

    if (!EnquiryId) {
      return res.status(400).json({
        success: false,
        message: "Enquiry ID is required",
      });
    }

    if (!GrandTotal) {
      return res.status(400).json({
        success: false,
        message: "Grand Total is required",
      });
    }
    if (!GrandTotal) {
      return res.status(400).json({
        success: false,
        message: "Grand Total is required",
      });
    }
    if (!TaxAmount) {
      return res.status(400).json({
        success: false,
        message: "Tax Amount is required",
      });
    }
    if (!OrderConfirmation) {
      return res.status(400).json({
        success: false,
        message: "Order Confirmation is required",
      });
    }
    if (!DealStatus) {
      return res.status(400).json({
        success: false,
        message: "Deal Status is required",
      });
    }
    if (!DealOwner) {
      return res.status(400).json({
        success: false,
        message: "Deal Owner is required",
      });
    }
    if (!CreatedBy) {
      return res.status(400).json({
        success: false,
        message: "Created By is required",
      });
    }
    if (!ShippingAddress) {
      return res.status(400).json({
        success: false,
        message: "Shipping Address is required",
      });
    }

    if (!TaxAmount) {
      return res.status(400).json({
        success: false,
        message: "Tax Amount is required",
      });
    }

    if (!OrderConfirmation) {
      return res.status(400).json({
        success: false,
        message: "Order Confirmation is required",
      });
    }

    if (!["Pending", "Confirmed"].includes(OrderConfirmation)) {
      return res.status(400).json({
        success: false,
        message: "Order Confirmation must be either 'Pending' or 'Confirmed'",
      });
    }

    if (!DealStatus) {
      return res.status(400).json({
        success: false,
        message: "Deal Status is required",
      });
    }

    if (!["Pending", "Confirmed"].includes(DealStatus)) {
      return res.status(400).json({
        success: false,
        message: "Deal Status must be either 'Pending' or 'Confirmed'",
      });
    }

    if (!DealOwner) {
      return res.status(400).json({
        success: false,
        message: "Deal Owner is required",
      });
    }

    if (!CreatedBy) {
      return res.status(400).json({
        success: false,
        message: "CreatedBy is required",
      });
    }

    // Check if creator employee exists
    const creator = await Employees.findByPk(CreatedBy);
    if (!creator) {
      return res.status(404).json({
        success: false,
        message: "Creator employee not found",
      });
    }

    // Check if deal owner employee exists
    const dealOwner = await Employees.findByPk(DealOwner);
    if (!dealOwner) {
      return res.status(404).json({
        success: false,
        message: "Deal owner employee not found",
      });
    }

    // Create new quotation
    const newQuotation = await Quotations.create({
      QId,
      CustomerId,
      SupplierId,
      EnquiryId,
      Comments,
      Attachments,
      EmailRecipient,
      Signature,
      TermsAndConditions,
      GrandTotal,
      TaxAmount,
      OrderConfirmation,
      DealStatus,
      DealOwner,
      CreatedBy,
      ShippingAddress,
    });

    // Fetch the created quotation with details
    const quotationWithDetails = await Quotations.findByPk(newQuotation.QId, {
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

    res.status(201).json({
      success: true,
      message: "Quotation created successfully",
      data: quotationWithDetails,
    });
  } catch (error) {
    console.error("Error creating quotation:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create quotation",
      error: error.message,
    });
  }
};

module.exports = createNewQuotation;
