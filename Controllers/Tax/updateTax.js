const { Tax } = require("../../ORM/models");

const updateTax = async (req, res) => {
  try {
    const { id } = req.params;
    const { SGST, CGST } = req.body;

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

    // Validate at least one field is provided for update
    if (!SGST && !CGST) {
      return res.status(400).json({
        message: "At least one field (SGST or CGST) is required for update",
        status: false,
      });
    }

    // Update tax record
    const updatedTax = await existingTax.update({
      ...(SGST && { SGST }),
      ...(CGST && { CGST }),
    });

    res.status(200).json({
      message: "Tax record updated successfully",
      status: true,
      data: updatedTax,
    });
  } catch (error) {
    console.error("Error updating tax record:", error);
    res.status(500).json({
      message: "Internal server error",
      status: false,
      error: error.message,
    });
  }
};

module.exports = updateTax;
