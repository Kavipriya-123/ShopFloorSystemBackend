const { PurchaseRequests } = require("../../ORM/models");

const deletePurchaseRequest = async (req, res) => {
  try {
    const { PrfId } = req.params;

    const purchaseRequest = await PurchaseRequests.findByPk(PrfId);
    if (!purchaseRequest) {
      return res.status(404).json({ error: "Purchase request not found" });
    }

    await purchaseRequest.destroy();

    res.status(200).json({
      message: "Purchase request deleted successfully"
    });
  } catch (error) {
    console.error("Error deleting purchase request:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = deletePurchaseRequest;