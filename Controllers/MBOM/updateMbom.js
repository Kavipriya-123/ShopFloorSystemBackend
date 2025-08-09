const { MBOMs } = require("../../ORM/models");

const updateMBOM = async (req, res) => {
  try {
    const { mbomId } = req.params;
    const [updated] = await MBOMs.update(req.body, {
      where: { MBOMId: mbomId },
    });

    if (!updated)
      return res.status(404).json({
        success: false,
        message: "MBOM not found",
      });

    const updatedMBOM = await MBOMs.findByPk(mbomId);
    res.status(200).json({ success: true, data: updatedMBOM });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update MBOM",
      error: error.message,
    });
  }
};

module.exports = updateMBOM;
