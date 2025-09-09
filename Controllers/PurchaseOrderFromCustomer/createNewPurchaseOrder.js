const {
  PurchaseOrderFromCustomer,
  Employees,
  Customers,
  Suppliers,
  Quotations,
} = require("../../ORM/models");

const createNewPurchaseOrder = async (req, res) => {
  try {
    const {
      PoId,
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
      CreatedBy,
    } = req.body;

    // Validate required fields
    if (!PoId) {
      return res.status(400).json({
        success: false,
        message: "Purchase Order ID is required",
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

    if (!QuotationId) {
      return res.status(400).json({
        success: false,
        message: "Quotation ID is required",
      });
    }

    if (GrandTotal === null || GrandTotal === undefined) {
      return res.status(400).json({
        success: false,
        message: "Grand Total is required",
      });
    }

    // FIX: Check for null or undefined instead of just a "falsy" value. This allows 0.
    if (TaxAmount === null || TaxAmount === undefined) {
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

    // Check if purchase order ID already exists
    const existingPurchaseOrder = await PurchaseOrderFromCustomer.findByPk(
      PoId
    );
    if (existingPurchaseOrder) {
      return res.status(409).json({
        success: false,
        message: "Purchase Order with this ID already exists",
      });
    }

    // Check if customer exists
    const customer = await Customers.findByPk(CustomerId);
    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    // Check if supplier exists
    const supplier = await Suppliers.findByPk(SupplierId);
    if (!supplier) {
      return res.status(404).json({
        success: false,
        message: "Supplier not found",
      });
    }

    // Check if quotation exists
    const quotation = await Quotations.findByPk(QuotationId);
    if (!quotation) {
      return res.status(404).json({
        success: false,
        message: "Quotation not found",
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

    // Create new purchase order
    const newPurchaseOrder = await PurchaseOrderFromCustomer.create({
      PoId,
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
      CreatedBy,
    });

    // Fetch the created purchase order with details
    const purchaseOrderWithDetails = await PurchaseOrderFromCustomer.findByPk(
      newPurchaseOrder.PoId,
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

    res.status(201).json({
      success: true,
      message: "Purchase order created successfully",
      data: purchaseOrderWithDetails,
    });
  } catch (error) {
    console.error("Error creating purchase order:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create purchase order",
      error: error.message,
    });
  }
};

module.exports = createNewPurchaseOrder;