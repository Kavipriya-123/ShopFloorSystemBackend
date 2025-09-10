// controllers/grn/deleteGRN.js
const { GRN, Items } = require("../../ORM/models");

const deleteGRN = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if GRN exists
    const existingGRN = await GRN.findByPk(id);
    if (!existingGRN) {
      return res.status(404).json({
        success: false,
        message: "GRN not found",
      });
    }

    // Reduce the item stock
    const item = await Items.findByPk(existingGRN.ItemId);
    if (item) {
      await Items.update(
        {
          Stock: (item.Stock || 0) - existingGRN.QuantityReceived,
        },
        {
          where: { ItemId: existingGRN.ItemId },
        }
      );
    }

    // Delete the GRN
    await existingGRN.destroy();

    res.status(200).json({
      success: true,
      message: "GRN deleted successfully",
      data: {
        GRNId: id,
        itemStockAdjusted: item ? true : false,
      },
    });
  } catch (error) {
    console.error("Error deleting GRN:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete GRN",
      error: error.message,
    });
  }
};

module.exports = deleteGRN;