// controllers/grn/getPOsBySupplier.js
const { PurchaseOrderFromCustomer, Suppliers,Sequelize } = require("../../ORM/models");
const { Op } = Sequelize;

const getPOsBySupplier = async (req, res) => {
  try {
    const { supplierId } = req.params;

    // Validate supplierId
    if (!supplierId || isNaN(parseInt(supplierId))) {
      return res.status(400).json({
        success: false,
        message: "Valid supplier ID is required",
      });
    }

    // Check if supplier exists
    const supplier = await Suppliers.findByPk(supplierId);
    if (!supplier) {
      return res.status(404).json({
        success: false,
        message: "Supplier not found",
      });
    }

    // Find all purchase orders for this supplier
    const purchaseOrders = await PurchaseOrderFromCustomer.findAll({
      where: { 
        SupplierId: supplierId,
      },
      include: [
        {
          model: Suppliers,
          as: "Supplier",
          attributes: ["SupplierId", "SupplierName", "SupplierLocation", "ContactNumber", "Email"],
        }
      ],
      order: [['PoId', 'DESC']]
    });

    res.status(200).json({
      success: true,
      message: "Purchase orders retrieved successfully",
      data: purchaseOrders,
      count: purchaseOrders.length,
      supplier: {
        SupplierId: supplier.SupplierId,
        SupplierName: supplier.SupplierName
      }
    });
  } catch (error) {
    console.error("Error fetching purchase orders:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve purchase orders",
      error: error.message,
    });
  }
};

module.exports = getPOsBySupplier;