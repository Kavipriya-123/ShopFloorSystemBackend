const { Tax } = require("../../ORM/models");

const deleteTax = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        message: "Tax ID is required",
        status: false,
      });
    }

    // Check if tax record exists
    const existingTax = await Tax.findByPk(id);
    if (!existingTax) {
      return res.status(404).json({
        message: "Tax record not found",
        status: false,
      });
    }

    // Delete the tax record
    await existingTax.destroy();

    res.status(200).json({
      message: "Tax record deleted successfully",
      status: true,
      data: { id: existingTax.Id },
    });
  } catch (error) {
    console.error("Error deleting tax record:", error);
    res.status(500).json({
      message: "Internal server error",
      status: false,
      error: error.message,
    });
  }
};

module.exports = deleteTax;
