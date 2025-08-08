const { PurchaseOrders } = require("../../ORM/models");

const deletePurchaseOrder = async (req, res) => {
  try {
    const { PurchaseOrderNo } = req.params;

    const purchaseOrder = await PurchaseOrders.findByPk(PurchaseOrderNo);
    if (!purchaseOrder) {
      return res.status(404).json({ error: "Purchase order not found" });
    }

    await purchaseOrder.destroy();

    res.status(200).json({
      message: "Purchase order deleted successfully"
    });
  } catch (error) {
    console.error("Error deleting purchase order:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = deletePurchaseOrder;