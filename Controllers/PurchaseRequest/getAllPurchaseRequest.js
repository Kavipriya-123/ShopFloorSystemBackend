const { PurchaseRequests } = require("../../ORM/models");

const getAllPurchaseRequests = async (req, res) => {
  try {
    const purchaseRequests = await PurchaseRequests.findAll({
      
      order: [["CreatedAt", "DESC"]]
    });

    res.status(200).json({
      message: "Purchase requests retrieved successfully",
      data: purchaseRequests
    });
  } catch (error) {
    console.error("Error fetching purchase requests:", error);
    res.status(500).json({ error: error.message });
  }
};

module.exports = getAllPurchaseRequests;