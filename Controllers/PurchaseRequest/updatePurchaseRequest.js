const { PurchaseRequests } = require("../../ORM/models");

const updatePurchaseRequest = async (req, res) => {
  try {
    const { PrfId } = req.params;
    const { 
      PartCode, 
      PartDescription, 
      Quantity, 
      RequiredDate, 
      Status,
      UpdatedBy 
    } = req.body;

    if (!UpdatedBy) {
      return res.status(400).json({ error: "UpdatedBy is required" });
    }

    const purchaseRequest = await PurchaseRequests.findByPk(PrfId);
    if (!purchaseRequest) {
      return res.status(404).json({ error: "Purchase request not found" });
    }

    await purchaseRequest.update({
      PartCode: PartCode || purchaseRequest.PartCode,
      PartDescription: PartDescription || purchaseRequest.PartDescription,
      Quantity: Quantity || purchaseRequest.Quantity,
      RequiredDate: RequiredDate || purchaseRequest.RequiredDate,
      Status: Status || purchaseRequest.Status,
      UpdatedBy
    });

    res.status(200).json({
      message: "Purchase request updated successfully",
      data: purchaseRequest
    });
  } catch (error) {
    console.error("Error updating purchase request:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = updatePurchaseRequest;