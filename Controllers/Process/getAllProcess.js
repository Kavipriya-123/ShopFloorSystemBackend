// controllers/processController.js
const { Process } = require("../../ORM/models");

const getAllProcesses = async (req, res) => {
  try {
    const processes = await Process.findAll({
      order: [["OpNo", "ASC"]], // sorted by OpNo for consistency
      attributes: ["OpNo", "Name", "Department"], // return only relevant fields
    });

    res.status(200).json({
      success: true,
      message: "Processes retrieved successfully",
      count: processes.length,
      data: processes,
    });
  } catch (error) {
    console.error("Error fetching processes:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve processes",
      error: error.message,
    });
  }
};

module.exports = getAllProcesses ;
