const {
  Items,
  Quotations,
  PurchaseOrderFromCustomer,
  PurchaseOrderToSuplier,
  Departments,
  Tax,
} = require("../../ORM/models");

const getItemsByQuotationId = async (req, res) => {
  try {
    const { quotationId } = req.params;

    // Validate quotation ID
    if (!quotationId) {
      return res.status(400).json({
        success: false,
        message: "Quotation ID is required",
      });
    }

    // Check if quotation exists
    const quotation = await Quotations.findByPk(quotationId);
    if (!quotation) {
      return res.status(404).json({
        success: false,
        message: "Quotation not found",
      });
    }

    // Fetch all items for the specified quotation
    const items = await Items.findAll({
      where: {
        QuotationId: quotationId,
      },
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
          model: Quotations,
          as: "Quotation",
          attributes: [
            "QId",
            "CustomerId",
            "SupplierId",
            "GrandTotal",
            "DealStatus",
            "OrderConfirmation",
            "ShippingAddress",
          ],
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
      ],
      order: [["ItemId", "ASC"]], // Order by ItemId ascending
    });

    res.status(200).json({
      success: true,
      message: `Items for quotation ${quotationId} fetched successfully`,
      quotationId: quotationId,
      totalItems: items.length,
      data: items,
    });
  } catch (error) {
    console.error("Error fetching items by quotation ID:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch items for quotation",
      error: error.message,
    });
  }
};

module.exports = getItemsByQuotationId;
