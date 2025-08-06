const { Roles } = require("../../ORM/models");
const { Op } = require("sequelize");

const getAllRoles = async (req, res) => {
  try {
    const { name } = req.query; // optional filter

    // Build filter dynamically
    const where = {};
    if (name) {
      where.Name = { [Op.like]: `%${name}%` };
    }

    // Fetch roles
    const roles = await Roles.findAll({
      where,
      order: [["CreatedAt", "DESC"]],
      attributes: [
        "RolesId",
        "Name",
        "Description",
        "CreatedAt",
        "UpdatedAt",
      ],
    });

    res.status(200).json({
      success: true,
      message: "Roles fetched successfully",
      count: roles.length,
      data: roles,
    });
  } catch (error) {
    console.error("Error fetching roles:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch roles",
      error: error.message,
    });
  }
};

module.exports = getAllRoles;