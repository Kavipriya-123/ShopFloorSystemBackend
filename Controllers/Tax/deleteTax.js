const { Tax } = require("../../ORM/models");

const deleteTax = async (req, res) => {
  try {
    const { taxId } = req.params;
    if (!taxId) {
      return res.status(400).json({
        success: false,
        message: "Tax ID is required",
      });
    }
    const tax = await Tax.findByPk(taxId);
    if (!tax) {
      return res.status(404).json({
        success: false,
        message: "Tax record not found",
      });
    }
    await tax.destroy();
    res.status(200).json({
      success: true,
      message: "Tax record deleted successfully",
      data: tax,
    });
  } catch (error) {
    console.error("Error deleting tax record:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete tax record",
      error: error.message,
    });
  }
};

module.exports = deleteTax;
