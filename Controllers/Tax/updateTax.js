const { Tax } = require("../../ORM/models");

const updateTax = async (req, res) => {
  try {
    const { taxId } = req.params;
    const { Cgst, Sgst } = req.body;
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
    if (!Cgst && !Sgst) {
      return res.status(400).json({
        success: false,
        message: "At least one field (CGST or SGST) is required for update",
      });
    }
    if (Cgst !== undefined) tax.Cgst = Cgst;
    if (Sgst !== undefined) tax.Sgst = Sgst;
    await tax.save();
    res.status(200).json({
      success: true,
      message: "Tax record updated successfully",
      data: tax,
    });
  } catch (error) {
    console.error("Error updating tax record:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update tax record",
      error: error.message,
    });
  }
};

module.exports = updateTax;
