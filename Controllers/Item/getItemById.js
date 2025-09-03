const {
  Items,
  Quotations,
  PurchaseOrderFromCustomer,
  PurchaseOrderToSuplier,
  Departments,
  Tax,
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

    // Fetch item with related details
    const item = await Items.findByPk(itemId, {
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
            "GrandTotal",
            "DealStatus",
            "OrderConfirmation",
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
