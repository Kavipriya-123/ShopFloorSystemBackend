const {
  Items,
  Quotations,
  PurchaseOrderFromCustomer,
} = require("../../ORM/models");

const createNewItem = async (req, res) => {
  try {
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
    if (!CGST) {
      return res.status(400).json({
        success: false,
        message: "CGST is required",
      });
    }
    if (!SGST) {
      return res.status(400).json({
        success: false,
        message: "SGST is required",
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

    // If POId is provided, validate that the purchase order exists
    if (POId) {
      const purchaseOrder = await PurchaseOrderFromCustomer.findByPk(POId);
      if (!purchaseOrder) {
        return res.status(404).json({
          success: false,
          message: "Purchase Order not found",
        });
      }
    }

    // Create new item
    const newItem = await Items.create({
      QuotationId,
      POId, // Include POId (can be null)
      ItemName,
      ItemDescription,
      Code,
      Quantity,
      Units,
      Price,
      CGST,
      SGST,
      PriceBeforeTax,
    });

    // Prepare includes array
    const includes = [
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
    ];

    // Add Purchase Order include if POId exists
    if (POId) {
      includes.push({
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
      });
    }

    // Fetch the created item with details
    const itemWithDetails = await Items.findByPk(newItem.ItemId, {
      include: includes,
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
