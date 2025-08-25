const { Tax } = require("../../ORM/models");

const getAllTax = async (req, res) => {
  try {
    const taxes = await Tax.findAll();
    res.status(200).json({
      success: true,
      message: "All tax records fetched successfully",
      data: taxes,
    });
  } catch (error) {
    console.error("Error fetching tax records:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch tax records",
      error: error.message,
    });
  }
};

module.exports = getAllTax;
