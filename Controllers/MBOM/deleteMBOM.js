const { MBOMs } = require("../../ORM/models");

const deleteMBOM = async (req, res) => {
  try {
    const { mbomId } = req.params;
    const deleted = await MBOMs.destroy({ where: { MBOMId: mbomId } });
    if (!deleted)
      return res.status(404).json({
        success: false,
        message: "MBOM not found",
      });
    res.status(200).json({ success: true, message: "MBOM deleted" });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete MBOM",
      error: error.message,
    });
  }
};

module.exports = deleteMBOM;
