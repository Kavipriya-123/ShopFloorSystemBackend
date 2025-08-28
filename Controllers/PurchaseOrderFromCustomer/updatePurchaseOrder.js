const {
  PurchaseOrderFromCustomer,
  Customers,
  Suppliers,
  Quotations,
  Employees,
} = require("../../ORM/models");

const updatePurchaseOrder = async (req, res) => {
  try {
    const { purchaseOrderId } = req.params;
    const {
      CustomerId,
      SupplierId,
      QuotationId,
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
    } = req.body;

    // Validate purchase order ID
    if (!purchaseOrderId) {
      return res.status(400).json({
        success: false,
        message: "Purchase Order ID is required",
      });
    }

    // Check if purchase order exists
    const existingPurchaseOrder = await PurchaseOrderFromCustomer.findByPk(
      purchaseOrderId
    );
    if (!existingPurchaseOrder) {
      return res.status(404).json({
        success: false,
        message: "Purchase order not found",
      });
    }

    // Validate at least one field is provided for update
    if (
      !CustomerId &&
      !SupplierId &&
      !QuotationId &&
      !Comments &&
      !Attachments &&
      !EmailRecipient &&
      !Signature &&
      !TermsAndConditions &&
      !GrandTotal &&
      !TaxAmount &&
      !OrderConfirmation &&
      !DealStatus &&
      !DealOwner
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

    // If CustomerId is provided, verify the customer exists
    if (CustomerId) {
      const customer = await Customers.findByPk(CustomerId);
      if (!customer) {
        return res.status(404).json({
          success: false,
          message: "Customer not found",
        });
      }
    }

    // If SupplierId is provided, verify the supplier exists
    if (SupplierId) {
      const supplier = await Suppliers.findByPk(SupplierId);
      if (!supplier) {
        return res.status(404).json({
          success: false,
          message: "Supplier not found",
        });
      }
    }

    // If QuotationId is provided, verify the quotation exists
    if (QuotationId) {
      const quotation = await Quotations.findByPk(QuotationId);
      if (!quotation) {
        return res.status(404).json({
          success: false,
          message: "Quotation not found",
        });
      }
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
    if (QuotationId) updateData.QuotationId = QuotationId;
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

    // Update the purchase order
    await PurchaseOrderFromCustomer.update(updateData, {
      where: { PoId: purchaseOrderId },
    });

    // Fetch the updated purchase order with details
    const updatedPurchaseOrder = await PurchaseOrderFromCustomer.findByPk(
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
            attributes: ["QId", "GrandTotal"],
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

    res.status(200).json({
      success: true,
      message: "Purchase order updated successfully",
      data: updatedPurchaseOrder,
    });
  } catch (error) {
    console.error("Error updating purchase order:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update purchase order",
      error: error.message,
    });
  }
};

module.exports = updatePurchaseOrder;
