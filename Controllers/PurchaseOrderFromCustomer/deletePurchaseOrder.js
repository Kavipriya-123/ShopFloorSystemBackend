const {
  PurchaseOrderFromCustomer,
  Customers,
  Suppliers,
  Quotations,
  Employees,
} = require("../../ORM/models");

const deletePurchaseOrder = async (req, res) => {
  try {
    const { purchaseOrderId } = req.params;

    // Validate purchase order ID
    if (!purchaseOrderId) {
      return res.status(400).json({
        success: false,
        message: "Purchase Order ID is required",
      });
    }

    // Check if purchase order exists and fetch with related data
    const existingPurchaseOrder = await PurchaseOrderFromCustomer.findByPk(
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

    if (!existingPurchaseOrder) {
      return res.status(404).json({
        success: false,
        message: "Purchase order not found",
      });
    }

    // Store purchase order info before deletion for response
    const purchaseOrderInfo = {
      PoId: existingPurchaseOrder.PoId,
      CustomerId: existingPurchaseOrder.CustomerId,
      SupplierId: existingPurchaseOrder.SupplierId,
      QuotationId: existingPurchaseOrder.QuotationId,
      GrandTotal: existingPurchaseOrder.GrandTotal,
      TaxAmount: existingPurchaseOrder.TaxAmount,
      OrderConfirmation: existingPurchaseOrder.OrderConfirmation,
      DealStatus: existingPurchaseOrder.DealStatus,
      Customer: existingPurchaseOrder.Customer,
      Supplier: existingPurchaseOrder.Supplier,
      Quotation: existingPurchaseOrder.Quotation,
      DealOwnerEmployee: existingPurchaseOrder.DealOwnerEmployee,
      Creator: existingPurchaseOrder.Creator,
    };

    // Delete the purchase order
    const deletedCount = await PurchaseOrderFromCustomer.destroy({
      where: { PoId: purchaseOrderId },
    });

    if (deletedCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Purchase order not found or already deleted",
      });
    }

    res.status(200).json({
      success: true,
      message: "Purchase order deleted successfully",
      deletedPurchaseOrder: purchaseOrderInfo,
    });
  } catch (error) {
    console.error("Error deleting purchase order:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete purchase order",
      error: error.message,
    });
  }
};

module.exports = deletePurchaseOrder;
