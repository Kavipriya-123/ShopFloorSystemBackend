const { PurchaseOrders } = require("../../ORM/models");

const updatePurchaseOrder = async (req, res) => {
  try {
    const { PurchaseOrderNo } = req.params;
    const { 
      DeliveredDate,
      Status,
      Remarks,
      UpdatedBy
    } = req.body;

    if (!UpdatedBy) {
      return res.status(400).json({ error: "UpdatedBy is required" });
    }

    const purchaseOrder = await PurchaseOrders.findByPk(PurchaseOrderNo);
    if (!purchaseOrder) {
      return res.status(404).json({ error: "Purchase order not found" });
    }

    await purchaseOrder.update({
      DeliveredDate: DeliveredDate || purchaseOrder.DeliveredDate,
      Status: Status || purchaseOrder.Status,
      Remarks: Remarks || purchaseOrder.Remarks,
      UpdatedBy
    });

    res.status(200).json({
      message: "Purchase order updated successfully",
      data: purchaseOrder
    });
  } catch (error) {
    console.error("Error updating purchase order:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = updatePurchaseOrder;