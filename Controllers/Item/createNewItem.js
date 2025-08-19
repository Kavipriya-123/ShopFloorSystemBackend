const { Items, Quotations } = require("../../ORM/models");

const createNewItem = async (req, res) => {
  try {
    const {
      QuotationId,
      ItemName,
      ItemDescription,
      Code,
      Quantity,
      Units,
      Price,
      Tax,
      PriceBeforeTax,
    } = req.body;

    // Validate required fields
    if (!QuotationId) {
      return res.status(400).json({
        success: false,
        message: "Quotation ID is required",
      });
    }

    if (!ItemName) {
      return res.status(400).json({
        success: false,
        message: "Item Name is required",
      });
    }

    if (!ItemDescription) {
      return res.status(400).json({
        success: false,
        message: "Item Description is required",
      });
    }

    if (!Code) {
      return res.status(400).json({
        success: false,
        message: "Code is required",
      });
    }

    if (!Quantity) {
      return res.status(400).json({
        success: false,
        message: "Quantity is required",
      });
    }

    if (!Units) {
      return res.status(400).json({
        success: false,
        message: "Units is required",
      });
    }

    if (!Price) {
      return res.status(400).json({
        success: false,
        message: "Price is required",
      });
    }

    if (!Tax) {
      return res.status(400).json({
        success: false,
        message: "Tax is required",
      });
    }

    if (!PriceBeforeTax) {
      return res.status(400).json({
        success: false,
        message: "Price Before Tax is required",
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

    // Create new item
    const newItem = await Items.create({
      QuotationId,
      ItemName,
      ItemDescription,
      Code,
      Quantity,
      Units,
      Price,
      Tax,
      PriceBeforeTax,
    });

    // Fetch the created item with quotation details
    const itemWithDetails = await Items.findByPk(newItem.ItemId, {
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
      ],
    });

    res.status(201).json({
      success: true,
      message: "Item created successfully",
      data: itemWithDetails,
    });
  } catch (error) {
    console.error("Error creating item:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create item",
      error: error.message,
    });
  }
};

module.exports = createNewItem;
