const {
  Items,
  Quotations,
  PurchaseOrderFromCustomer,
} = require("../../ORM/models");

const getItemById = async (req, res) => {
  try {
    const { itemId } = req.params;

    // Validate item ID
    if (!itemId) {
      return res.status(400).json({
        success: false,
        message: "Item ID is required",
      });
    }

    // Fetch item with quotation details
    const item = await Items.findByPk(itemId, {
      attributes: {
        include: ["CGST", "SGST"],
      },
      include: [
        {
          model: Quotations,
          as: "Quotation",
          attributes: [
            "QId",
            "CustomerId",
            "GrandTotal",
            "TaxAmount",
            "DealStatus",
            "OrderConfirmation",
          ],
        },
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
          required: false,
        },
      ],
    });

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Item fetched successfully",
      data: item,
    });
  } catch (error) {
    console.error("Error fetching item:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch item",
      error: error.message,
    });
  }
};

module.exports = getItemById;
