const { AssemblyBOMs } = require("../../ORM/models");

const deleteAssemblyBOM = async (req, res) => {
  try {
    const { bomId } = req.params;
    const deleted = await AssemblyBOMs.destroy({ where: { BOMId: bomId } });
    if (!deleted)
      return res
        .status(404)
        .json({ success: false, message: "Assembly BOM not found" });
    res.status(200).json({ success: true, message: "Assembly BOM deleted" });
  } catch (error) {
    res
      .status(500)
      .json({
        success: false,
        message: "Failed to delete Assembly BOM",
        error: error.message,
      });
  }
};

module.exports = deleteAssemblyBOM;
