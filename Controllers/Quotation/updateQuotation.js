const {
  Quotations,
  Customers,
  Suppliers,
  Enquiries,
  Employees,
} = require("../../ORM/models");

const updateQuotation = async (req, res) => {
  try {
    const { quotationId } = req.params;
    const {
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
      ShippingAddress,
    } = req.body;

    // Validate quotation ID
    if (!quotationId) {
      return res.status(400).json({
        success: false,
        message: "Quotation ID is required",
      });
    }

    // Check if quotation exists
    const existingQuotation = await Quotations.findByPk(quotationId);
    if (!existingQuotation) {
      return res.status(404).json({
        success: false,
        message: "Quotation not found",
      });
    }

    // Validate at least one field is provided for update
    if (
      !CustomerId &&
      !SupplierId &&
      !EnquiryId &&
      !Comments &&
      !Attachments &&
      !EmailRecipient &&
      !Signature &&
      !TermsAndConditions &&
      !GrandTotal &&
      !TaxAmount &&
      !OrderConfirmation &&
      !DealStatus &&
      !DealOwner &&
      !ShippingAddress
    ) {
      return res.status(400).json({
        success: false,
        message: "At least one field is required for update",
      });
    }

    // Validate OrderConfirmation if provided
    if (
      OrderConfirmation &&
      !["Pending", "Confirmed","Rejected"].includes(OrderConfirmation)
    ) {
      return res.status(400).json({
        success: false,
        message: "Order Confirmation must be either 'Pending' or 'Confirmed' or 'Rejected'",
      });
    }

    // Validate DealStatus if provided
    if (DealStatus && !["Pending", "Confirmed"].includes(DealStatus)) {
      return res.status(400).json({
        success: false,
        message: "Deal Status must be either 'Pending' or 'Confirmed'",
      });
    }

    // If DealOwner is provided, verify the employee exists
    if (DealOwner) {
      const dealOwner = await Employees.findByPk(DealOwner);
      if (!dealOwner) {
        return res.status(404).json({
          success: false,
          message: "Deal owner employee not found",
        });
      }
    }

    // Prepare update data
    const updateData = {};
    if (CustomerId) updateData.CustomerId = CustomerId;
    if (SupplierId) updateData.SupplierId = SupplierId;
    if (EnquiryId) updateData.EnquiryId = EnquiryId;
    if (Comments !== undefined) updateData.Comments = Comments;
    if (Attachments !== undefined) updateData.Attachments = Attachments;
    if (EmailRecipient !== undefined)
      updateData.EmailRecipient = EmailRecipient;
    if (Signature !== undefined) updateData.Signature = Signature;
    if (TermsAndConditions !== undefined)
      updateData.TermsAndConditions = TermsAndConditions;
    if (GrandTotal !== undefined) updateData.GrandTotal = GrandTotal;
    if (TaxAmount !== undefined) updateData.TaxAmount = TaxAmount;
    if (OrderConfirmation) updateData.OrderConfirmation = OrderConfirmation;
    if (DealStatus) updateData.DealStatus = DealStatus;
    if (DealOwner) updateData.DealOwner = DealOwner;
    if (ShippingAddress !== undefined)
      updateData.ShippingAddress = ShippingAddress;

    // Update the quotation
    await Quotations.update(updateData, {
      where: { QId: quotationId },
    });

    // Fetch the updated quotation with details
    const updatedQuotation = await Quotations.findByPk(quotationId, {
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

    res.status(200).json({
      success: true,
      message: "Quotation updated successfully",
      data: updatedQuotation,
    });
  } catch (error) {
    console.error("Error updating quotation:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update quotation",
      error: error.message,
    });
  }
};

module.exports = updateQuotation;
