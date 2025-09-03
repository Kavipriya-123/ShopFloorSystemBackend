const { Tax } = require("../../ORM/models");

const createNewTax = async (req, res) => {
  try {
    const { SGST, CGST } = req.body;

    // Validate required fieldss
    if (!SGST || !CGST) {
      return res.status(400).json({
        message: "SGST and CGST are required fields",
        status: false,
      });
    }

    // Create new tax record
    const newTax = await Tax.create({
      SGST,
      CGST,
    });

    res.status(201).json({
      message: "Tax created successfully",
      status: true,
      data: newTax,
    });
  } catch (error) {
    console.error("Error creating tax:", error);
    res.status(500).json({
      message: "Internal server error",
      status: false,
      error: error.message,
    });
  }
};

module.exports = createNewTax;
