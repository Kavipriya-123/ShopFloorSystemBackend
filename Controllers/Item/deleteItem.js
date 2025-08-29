const {
  Items,
  Quotations,
  PurchaseOrderFromCustomer,
} = require("../../ORM/models");

const deleteItem = async (req, res) => {
  try {
    const { itemId } = req.params;

    // Validate item ID
    if (!itemId) {
      return res.status(400).json({
        success: false,
        message: "Item ID is required",
      });
    }

    // Check if item exists and get details before deletion
    const existingItem = await Items.findByPk(itemId, {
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

    if (!existingItem) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    // Store item info before deletion for response
    const itemInfo = {
      ItemId: existingItem.ItemId,
      QuotationId: existingItem.QuotationId,
      ItemName: existingItem.ItemName,
      ItemDescription: existingItem.ItemDescription,
      Code: existingItem.Code,
      Quantity: existingItem.Quantity,
      Units: existingItem.Units,
      Price: existingItem.Price,
      Tax: existingItem.Tax,
      PriceBeforeTax: existingItem.PriceBeforeTax,
      Quotation: existingItem.Quotation,
    };

    // Delete the item
    const deletedCount = await Items.destroy({
      where: { ItemId: itemId },
    });

    if (deletedCount === 0) {
      return res.status(500).json({
        success: false,
        message: "Failed to delete item",
      });
    }

    res.status(200).json({
      success: true,
      message: "Item deleted successfully",
      data: {
        deletedItem: itemInfo,
        deletedAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("Error deleting item:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete item",
      error: error.message,
    });
  }
};

module.exports = deleteItem;
