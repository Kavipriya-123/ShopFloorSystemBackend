const { WorkOrderFromCustomer, Customers, Suppliers, Quotations } = require("../../ORM/models");

const updateWorkOrderFromCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const {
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
      Priority,
      Status,
      StartDate,
      EndDate
    } = req.body;

    const workOrder = await WorkOrderFromCustomer.findByPk(id);
    if (!workOrder) {
      return res.status(404).json({
        success: false,
        message: "Work order not found",
      });
    }

    // Validate customer exists if provided
    if (CustomerId) {
      const customer = await Customers.findByPk(CustomerId);
      if (!customer) {
        return res.status(404).json({
          success: false,
          message: "Customer not found",
        });
      }
    }

    // Validate supplier exists if provided
    if (SupplierId) {
      const supplier = await Suppliers.findByPk(SupplierId);
      if (!supplier) {
        return res.status(404).json({
          success: false,
          message: "Supplier not found",
        });
      }
    }

    // Validate quotation exists if provided
    if (QuotationId) {
      const quotation = await Quotations.findByPk(QuotationId);
      if (!quotation) {
        return res.status(404).json({
          success: false,
          message: "Quotation not found",
        });
      }
    }

    // Validate numeric fields if provided
    if (GrandTotal && isNaN(parseFloat(GrandTotal))) {
      return res.status(400).json({
        success: false,
        message: "GrandTotal must be a valid number",
      });
    }

    if (TaxAmount && isNaN(parseFloat(TaxAmount))) {
      return res.status(400).json({
        success: false,
        message: "TaxAmount must be a valid number",
      });
    }

    // Validate status if provided
    const validStatuses = ["Active", "Inactive", "Completed"];
    if (Status && !validStatuses.includes(Status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be one of: Active, Inactive, Completed",
      });
    }

    // Prepare update data
    const updateData = {
      CustomerId: CustomerId ?? workOrder.CustomerId,
      SupplierId: SupplierId ?? workOrder.SupplierId,
      QuotationId: QuotationId ?? workOrder.QuotationId,
      Comments: Comments !== undefined ? Comments : workOrder.Comments,
      Attachments: Attachments !== undefined ? Attachments : workOrder.Attachments,
      EmailRecipients: EmailRecipients !== undefined ? EmailRecipients : workOrder.EmailRecipients,
      Signature: Signature !== undefined ? Signature : workOrder.Signature,
      TermsAndConditions: TermsAndConditions !== undefined ? TermsAndConditions : workOrder.TermsAndConditions,
      GrandTotal: GrandTotal ? parseFloat(GrandTotal) : workOrder.GrandTotal,
      TaxAmount: TaxAmount ? parseFloat(TaxAmount) : workOrder.TaxAmount,
      DealOwner: DealOwner ?? workOrder.DealOwner,
      Priority: Priority ?? workOrder.Priority,
      Status: Status ?? workOrder.Status,
      StartDate: StartDate !== undefined ? StartDate : workOrder.StartDate,
      EndDate: EndDate !== undefined ? EndDate : workOrder.EndDate
    };

    await workOrder.update(updateData);

    res.status(200).json({
      success: true,
      message: "Work order updated successfully",
      data: workOrder,
    });
  } catch (error) {
    console.error("Error updating work order:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update work order",
      error: error.message,
    });
  }
};

module.exports = updateWorkOrderFromCustomer;