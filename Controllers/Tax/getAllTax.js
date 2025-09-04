const { Tax } = require("../../ORM/models");

const getAllTax = async (req, res) => {
  try {
    const taxRecords = await Tax.findAll({
      order: [["Id", "ASC"]],
    });

    if (taxRecords.length === 0) {
      return res.status(404).json({
        message: "No tax records found",
        status: false,
      });
    }

    res.status(200).json({
      message: "Tax records retrieved successfully",
      status: true,
      data: taxRecords,
    });
  } catch (error) {
    console.error("Error fetching tax records:", error);
    res.status(500).json({
      message: "Internal server error",
      status: false,
      error: error.message,
    });
  }
};

module.exports = getAllTax;
