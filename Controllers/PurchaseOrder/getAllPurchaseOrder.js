const { PurchaseOrders} = require("../../ORM/models");

const getAllPurchaseOrders = async (req, res) => {
  try {
    const purchaseOrders = await PurchaseOrders.findAll({
      
      order: [["CreatedAt", "DESC"]]
    });

    res.status(200).json({
      message: "Purchase orders retrieved successfully",
      data: purchaseOrders
    });
  } catch (error) {
    console.error("Error fetching purchase orders:", error);
    res.status(500).json({ error: error.message });
  }
};

module.exports = getAllPurchaseOrders;