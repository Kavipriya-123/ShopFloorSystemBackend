const { Tax } = require("../../ORM/models");

const createTax = async (req, res) => {
  try {
    const { Cgst, Sgst } = req.body;
    if (!Cgst || !Sgst) {
      return res.status(400).json({
        success: false,
        message: "Both CGST and SGST are required",
      });
    }
    const newTax = await Tax.create({ Cgst, Sgst });
    res.status(201).json({
      success: true,
      message: "Tax record created successfully",
      data: newTax,
    });
  } catch (error) {
    console.error("Error creating tax record:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create tax record",
      error: error.message,
    });
  }
};

module.exports = createTax;
