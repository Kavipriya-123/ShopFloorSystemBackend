const {
  Items,
  Quotations,
  PurchaseOrderFromCustomer,
} = require("../../ORM/models");

const updateItem = async (req, res) => {
  try {
    const { itemId } = req.params;
    const {
      QuotationId,
      POId, // Optional field
      ItemName,
      ItemDescription,
      Code,
      Quantity,
      Units,
      Price,
      CGST,
      SGST,
      PriceBeforeTax,
    } = req.body;

    // Validate item ID
    if (!itemId) {
      return res.status(400).json({
        success: false,
        message: "Item ID is required",
      });
    }

    // Check if item exists
    const existingItem = await Items.findByPk(itemId);
    if (!existingItem) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    // Validate at least one field is provided for update
    if (
      !QuotationId &&
      !ItemName &&
      !ItemDescription &&
      !Code &&
      !Quantity &&
      !Units &&
      !Price &&
      !CGST &&
      !SGST &&
      !PriceBeforeTax
    ) {
      return res.status(400).json({
        success: false,
        message: "At least one field is required for update",
      });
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

    // If POId is provided, verify the purchase order exists
    if (POId) {
      const purchaseOrder = await PurchaseOrderFromCustomer.findByPk(POId);
      if (!purchaseOrder) {
        return res.status(404).json({
          success: false,
          message: "Purchase Order not found",
        });
      }
    }

    // Prepare update data
    const updateData = {};
    if (QuotationId) updateData.QuotationId = QuotationId;
    if (POId !== undefined) updateData.POId = POId; // Allow setting to null
    if (ItemName !== undefined) updateData.ItemName = ItemName;
    if (ItemDescription !== undefined)
      updateData.ItemDescription = ItemDescription;
    if (Code !== undefined) updateData.Code = Code;
    if (Quantity !== undefined) updateData.Quantity = Quantity;
    if (Units !== undefined) updateData.Units = Units;
    if (Price !== undefined) updateData.Price = Price;
    if (CGST !== undefined) updateData.CGST = CGST;
    if (SGST !== undefined) updateData.SGST = SGST;
    if (PriceBeforeTax !== undefined)
      updateData.PriceBeforeTax = PriceBeforeTax;

    // Update the item
    await Items.update(updateData, {
      where: { ItemId: itemId },
    });

    // Fetch the updated item with quotation and purchase order details
    const updatedItem = await Items.findByPk(itemId, {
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

    res.status(200).json({
      success: true,
      message: "Item updated successfully",
      data: updatedItem,
    });
  } catch (error) {
    console.error("Error updating item:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update item",
      error: error.message,
    });
  }
};

module.exports = updateItem;
