const { PurchaseOrders } = require("../../ORM/models");

const createPurchaseOrder = async (req, res) => {
  try {
    const { 
      EnquiryId,
      PrfNo,
      WorkOrderNo,
      DeliveredDate,
      SupplierId,
      CreatedBy,
      Remarks
    } = req.body;

    if (!PrfNo || !SupplierId || !CreatedBy) {
      return res.status(400).json({ 
        error: "PrfNo, SupplierId, and CreatedBy are required fields" 
      });
    }

    const purchaseOrder = await PurchaseOrders.create({
      EnquiryId,
      PrfNo,
      WorkOrderNo,
      DeliveredDate,
      SupplierId,
      CreatedBy,
      UpdatedBy: CreatedBy, // Set UpdatedBy same as CreatedBy initially
      Remarks,
      Status: 'Pending' // Default status
    });

    res.status(201).json({
      message: "Purchase order created successfully",
      data: purchaseOrder
    });
  } catch (error) {
    console.error("Error creating purchase order:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = createPurchaseOrder;