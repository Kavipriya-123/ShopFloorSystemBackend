const { MBOMs } = require("../../ORM/models");

const createMBOM = async (req, res) => {
  try {
    const newMBOM = await MBOMs.create(req.body);
    res.status(201).json({ success: true, data: newMBOM });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create MBOM",
      error: error.message,
    });
  }
};

module.exports = createMBOM;
