const { Pincodes } = require("../../ORM/models");
const { Op } = require("sequelize");

const getAllPincode = async (req, res) => {
  try {
    // Get search query parameter if provided
    const { search } = req.query;
    
    // Build where condition if search parameter exists
    const where = search ? {
      [Op.or]: [
        { Pincode: { [Op.like]: `%${search}%` } },
        { Location: { [Op.like]: `%${search}%` } }
      ]
    } : {};

    const pincodes = await Pincodes.findAll({
      where,
      order: [["CreatedAt", "DESC"]],
      attributes: [
        "Id", 
        "Pincode", 
        "Location", 
        "State",
      ],
    });

    res.status(200).json({
      success: true,
      message: "Pincodes fetched successfully",
      count: pincodes.length, 
      data: pincodes, 
    });
  } catch (error) {
    console.error("Error fetching Pincodes:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch Pincodes",
      error: error.message,
    });
  }
};

module.exports = getAllPincode;