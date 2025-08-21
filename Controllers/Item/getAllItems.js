const { Items, Quotations } = require("../../ORM/models");
const { Op } = require("sequelize");

const getAllItems = async (req, res) => {
  try {
    const { quotationId, itemName, code } = req.query;

    // Build filter dynamically
    const where = {};

    if (quotationId) {
      where.QuotationId = quotationId;
    }

    if (itemName) {
      where.ItemName = {
        [Op.like]: `%${itemName}%`,
      };
    }

    if (code) {
      where.Code = code;
    }

    // Fetch items with related quotation information
    const items = await Items.findAll({
      where,
      order: [["ItemId", "DESC"]],
      include: [
        {
          model: Quotations,
          as: "Quotation",
          attributes: [
            "QId",
            "CustomerId",
            "GrandTotal",
            "TaxAmount",
            "DealStatus",
          ],
          required: false,
        },
      ],
    });

    res.status(200).json({
      success: true,
      message: "Items retrieved successfully",
      data: items,
      count: items.length,
      filters: {
        quotationId,
        itemName,
        code,
      },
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

module.exports = getAllItems;
