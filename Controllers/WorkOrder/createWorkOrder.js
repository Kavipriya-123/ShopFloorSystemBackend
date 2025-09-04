const { WorkOrder } = require('../../ORM/models');

const createWorkOrder = async (req, res) => {
  try {
    const {
      WorkOrderNo,
      CustomerId,
      SupplierID,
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
      EndDate,
      PurchaseOrderFromCustomerID
    } = req.body;

    // Check if work order already exists
    const existingWorkOrder = await WorkOrder.findByPk(WorkOrderNo);
    if (existingWorkOrder) {
      return res.status(400).json({
        success: false,
        message: 'Work order with this number already exists'
      });
    }

    // Create new work order
    const newWorkOrder = await WorkOrder.create({
      WorkOrderNo,
      CustomerId,
      SupplierID,
      QuotationId,
      Comments,
      Attachments: Attachments || [],
      EmailRecipients: EmailRecipients || [],
      Signature,
      TermsAndConditions,
      GrandTotal: GrandTotal || 0,
      TaxAmount: TaxAmount || 0,
      DealOwner,
      CreatedBy,
      Priority: Priority || 'Medium',
      Status: Status || 'Draft',
      StartDate,
      EndDate,
      PurchaseOrderFromCustomerID
    });

    res.status(201).json({
      success: true,
      message: 'Work order created successfully',
      data: newWorkOrder
    });

  } catch (error) {
    console.error('Error creating work order:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create work order',
      error: error.message
    });
  }
};

module.exports = createWorkOrder;