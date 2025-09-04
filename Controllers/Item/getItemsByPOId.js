const {
  Items,
  Quotations,
  PurchaseOrderFromCustomer,
  PurchaseOrderToSuplier,
  Departments,
  Tax,
} = require("../../ORM/models");

const getItemsByPOId = async (req, res) => {
  try {
    const { poId } = req.params;
    const { type } = req.query; // Optional query parameter to specify PO type

    // Validate Purchase Order ID
    if (!poId) {
      return res.status(400).json({
        success: false,
        message: "Purchase Order ID is required",
      });
    }

    // Build where clause based on type
    let whereClause = {};
    if (type === "customer" || !type) {
      whereClause.POFromCustomerId = poId;
      // Check if purchase order from customer exists
      const purchaseOrder = await PurchaseOrderFromCustomer.findByPk(poId);
      if (!purchaseOrder) {
        return res.status(404).json({
          success: false,
          message: "Purchase Order From Customer not found",
        });
      }
    } else if (type === "supplier") {
      whereClause.POToSuplierId = poId;
      // Check if purchase order to supplier exists
      const purchaseOrder = await PurchaseOrderToSuplier.findByPk(poId);
      if (!purchaseOrder) {
        return res.status(404).json({
          success: false,
          message: "Purchase Order To Supplier not found",
        });
      }
    } else {
      return res.status(400).json({
        success: false,
        message: "Invalid type. Use 'customer' or 'supplier'",
      });
    }

    // Fetch all items for the specified purchase order
    const items = await Items.findAll({
      where: whereClause,
      include: [
        {
          model: Tax,
          as: "Tax",
          attributes: ["Id", "SGST", "CGST"],
          required: false,
        },
        {
          model: Departments,
          as: "Department",
          attributes: ["DepartmentsId", "Name"],
          required: false,
        },
        {
          model: PurchaseOrderFromCustomer,
          as: "Purchase Order From Customer",
          attributes: [
            "PoId",
            "CustomerId",
            "SupplierId",
            "GrandTotal",
            "DealStatus",
            "OrderConfirmation",
          ],
          required: false,
        },
        {
          model: PurchaseOrderToSuplier,
          as: "Purchase Order To Supplier",
          attributes: ["PoId", "SupplierId", "GrandTotal", "DealStatus"],
          required: false,
        },
        {
          model: Quotations,
          as: "Quotation",
          attributes: [
            "QId",
            "CustomerId",
            "SupplierId",
            "GrandTotal",
            "DealStatus",
            "OrderConfirmation",
          ],
          required: false,
        },
      ],
      order: [["ItemId", "ASC"]], // Order by ItemId ascending
    });

    res.status(200).json({
      success: true,
      message: `Items for purchase order ${poId} fetched successfully`,
      purchaseOrderId: poId,
      totalItems: items.length,
      data: items,
    });
  } catch (error) {
    console.error("Error fetching items by Purchase Order ID:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch items for purchase order",
      error: error.message,
    });
  }
};

module.exports = getItemsByPOId;
