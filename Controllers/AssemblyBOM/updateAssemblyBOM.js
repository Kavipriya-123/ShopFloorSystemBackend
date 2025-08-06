const { AssemblyBOMs } = require("../../ORM/models");

const updateAssemblyBOM = async (req, res) => {
  try {
    const { bomId } = req.params;
    const [updated] = await AssemblyBOMs.update(req.body, {
      where: { BOMId: bomId },
    });
    if (!updated)
      return res
        .status(404)
        .json({ success: false, message: "Assembly BOM not found" });
    const updatedBOM = await AssemblyBOMs.findByPk(bomId);
    res.status(200).json({ success: true, data: updatedBOM });
  } catch (error) {
    res
      .status(500)
      .json({
        success: false,
        message: "Failed to update Assembly BOM",
        error: error.message,
      });
  }
};

module.exports = updateAssemblyBOM;
