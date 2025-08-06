const { AssemblyBOMs } = require("../../ORM/models");

const createAssemblyBOM = async (req, res) => {
  try {
    const newBOM = await AssemblyBOMs.create(req.body);
    res.status(201).json({ success: true, data: newBOM });
  } catch (error) {
    res
      .status(500)
      .json({
        success: false,
        message: "Failed to create Assembly BOM",
        error: error.message,
      });
  }
};

module.exports = createAssemblyBOM;
