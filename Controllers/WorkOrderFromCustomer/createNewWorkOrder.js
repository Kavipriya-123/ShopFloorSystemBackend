const { WorkOrderFromCustomer, Customers, Suppliers, Quotations } = require("../../ORM/models");

const createWorkOrderFromCustomer = async (req, res) => {
  try {
    const {
      WorkOrderId,
      CustomerId,
      SupplierId,
      QuotationId,
      Comments,
      Attachments,
      EmailRecipients,
      Signature,
      TermsAndConditions,
      GrandTotal,
      TaxAmount,
      DealOwner,
      CreatedBy,
      Priority,
      Status,
      StartDate,
      EndDate
    } = req.body;

    // Validate required fields
    if (!WorkOrderId || !CustomerId || !SupplierId || !QuotationId || !GrandTotal || !TaxAmount || !DealOwner || !CreatedBy) {
      return res.status(400).json({
        success: false,
        message: "WorkOrderId, CustomerId, SupplierId, QuotationId, GrandTotal, TaxAmount, DealOwner, and CreatedBy are required",
      });
    }

    // Check if work order ID exists
    const existingWorkOrder = await WorkOrderFromCustomer.findByPk(WorkOrderId);
    if (existingWorkOrder) {
      return res.status(409).json({
        success: false,
        message: "Work order with this ID already exists",
      });
    }

    // Validate customer exists
    const customer = await Customers.findByPk(CustomerId);
    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    // Validate supplier exists
    const supplier = await Suppliers.findByPk(SupplierId);
    if (!supplier) {
      return res.status(404).json({
        success: false,
        message: "Supplier not found",
      });
    }

    // Validate quotation exists
    const quotation = await Quotations.findByPk(QuotationId);
    if (!quotation) {
      return res.status(404).json({
        success: false,
        message: "Quotation not found",
      });
    }

    // Validate numeric fields
    if (isNaN(parseFloat(GrandTotal)) || isNaN(parseFloat(TaxAmount))) {
      return res.status(400).json({
        success: false,
        message: "GrandTotal and TaxAmount must be valid numbers",
      });
    }

    // Validate status
    const validStatuses = ["Active", "Inactive", "Completed"];
    if (Status && !validStatuses.includes(Status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be one of: Active, Inactive, Completed",
      });
    }

    // Create work order
    const newWorkOrder = await WorkOrderFromCustomer.create({
      WorkOrderId,
      CustomerId,
      SupplierId,
      QuotationId,
      Comments: Comments || null,
      Attachments: Attachments || null,
      EmailRecipients: EmailRecipients || null,
      Signature: Signature || null,
      TermsAndConditions: TermsAndConditions || null,
      GrandTotal: parseFloat(GrandTotal),
      TaxAmount: parseFloat(TaxAmount),
      DealOwner,
      CreatedBy,
      Priority: Priority || 3,
      Status: Status || "Active",
      StartDate: StartDate || null,
      EndDate: EndDate || null
    });

    res.status(201).json({
      success: true,
      message: "Work order created successfully",
      data: newWorkOrder,
    });
  } catch (error) {
    console.error("Error creating work order:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create work order",
      error: error.message,
    });
  }
};

module.exports = createWorkOrderFromCustomer;