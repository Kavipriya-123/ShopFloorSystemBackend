const {
  Items,
  Quotations,
  PurchaseOrderFromCustomer,
} = require("../../ORM/models");

const getItemsByPOId = async (req, res) => {
  try {
    const { poId } = req.params;

    // Validate Purchase Order ID
    if (!poId) {
      return res.status(400).json({
        success: false,
        message: "Purchase Order ID is required",
      });
    }

    // Check if purchase order exists
    const purchaseOrder = await PurchaseOrderFromCustomer.findByPk(poId);
    if (!purchaseOrder) {
      return res.status(404).json({
        success: false,
        message: "Purchase Order not found",
      });
    }

    // Fetch all items for the specified purchase order
    const items = await Items.findAll({
      where: {
        POId: poId,
      },
      attributes: {
        include: ["CGST", "SGST"],
      },
      include: [
        {
          model: PurchaseOrderFromCustomer,
          as: "Purchase Order",
          attributes: [
            "PoId",
            "CustomerId",
            "SupplierId",
            "GrandTotal",
            "TaxAmount",
            "DealStatus",
            "OrderConfirmation",
          ],
        },
        {
          model: Quotations,
          as: "Quotation",
          attributes: [
            "QId",
            "CustomerId",
            "SupplierId",
            "GrandTotal",
            "TaxAmount",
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
