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
    let whereClause = { POFromCustomerId: poId };

    const purchaseOrder = await PurchaseOrderFromCustomer.findByPk(poId);
    if (!purchaseOrder) {
      return res.status(404).json({
        success: false,
        message: "Purchase Order not found",
      });
    }

    const items = await Items.findAll({
      where: whereClause,
      include: [
        {
          model: Tax,
          as: "Tax",
          attributes: ["Id", "SGST", "CGST"],
          required: false, // Use left join to include items even without tax info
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
          attributes: ["QId", "GrandTotal"],
          required: false,
        },
      ],
      order: [["ItemId", "ASC"]],
    });

    res.status(200).json({
      success: true,
      message: `Items for purchase order ${poId} fetched successfully`,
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