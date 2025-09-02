const { Tax } = require("../../ORM/models");

const getTaxById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        message: "Tax ID is required",
        status: false,
      });
    }

    const tax = await Tax.findByPk(id);

    if (!tax) {
      return res.status(404).json({
        message: "Tax record not found",
        status: false,
      });
    }

    res.status(200).json({
      message: "Tax record retrieved successfully",
      status: true,
      data: tax,
    });
  } catch (error) {
    console.error("Error fetching tax record:", error);
    res.status(500).json({
      message: "Internal server error",
      status: false,
      error: error.message,
    });
  }
};

module.exports = getTaxById;
