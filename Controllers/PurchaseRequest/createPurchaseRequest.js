const { PurchaseRequests } = require("../../ORM/models");

const createPurchaseRequest = async (req, res) => {
  try {
    const { 
      PartCode, 
      PartDescription, 
      Quantity, 
      RequestedBy, 
      RequiredDate, 
      CreatedBy 
    } = req.body;

    if (!PartCode || !PartDescription || !Quantity || !RequestedBy || !RequiredDate || !CreatedBy) {
      return res.status(400).json({ 
        error: "PartCode, PartDescription, Quantity, RequestedBy, RequiredDate, and CreatedBy are required" 
      });
    }

    const purchaseRequest = await PurchaseRequests.create({
      PartCode,
      PartDescription,
      Quantity,
      RequestedBy,
      RequiredDate,
      CreatedBy,
      UpdatedBy: CreatedBy, // Set UpdatedBy same as CreatedBy initially
      Status: 'Pending' // Default status
    });

    res.status(201).json({
      message: "Purchase request created successfully",
      data: purchaseRequest
    });
  } catch (error) {
    console.error("Error creating purchase request:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = createPurchaseRequest;