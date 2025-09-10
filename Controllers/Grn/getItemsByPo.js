// controllers/grn/getItemsByPO.js
const { Items, PurchaseOrderFromCustomer, Suppliers } = require("../../ORM/models");
const { Op } = require("sequelize");

const getItemsByPO = async (req, res) => {
  try {
    const { poNo } = req.params;

    // Validate poNo
    if (!poNo) {
      return res.status(400).json({
        success: false,
        message: "Purchase order number is required",
      });
    }

    // Check if purchase order exists
    const purchaseOrder = await PurchaseOrderFromCustomer.findByPk(poNo, {
      include: [
        {
          model: Suppliers,
          as: "Supplier",
          attributes: ["SupplierId", "SupplierName"]
        }
      ]
    });
    
    if (!purchaseOrder) {
      return res.status(404).json({
        success: false,
        message: "Purchase order not found",
      });
    }

    // Find all items for this purchase order
    // Items can be linked to PO through either POToSuplierId or POFromCustomerId
    const items = await Items.findAll({
      where: { 
        [Op.or]: [
          { POToSuplierId: poNo },
          { POFromCustomerId: poNo }
        ]
      },
      order: [['ItemId', 'ASC']]
    });

    res.status(200).json({
      success: true,
      message: "Items retrieved successfully",
      data: items,
      count: items.length,
      purchaseOrder: {
        PurchaseOrderNo: purchaseOrder.PoId,
        SupplierId: purchaseOrder.SupplierId,
        SupplierName: purchaseOrder.Supplier?.SupplierName || "Unknown Supplier"
      }
    });
  } catch (error) {
    console.error("Error fetching items:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve items",
      error: error.message,
    });
  }
};

module.exports = getItemsByPO;