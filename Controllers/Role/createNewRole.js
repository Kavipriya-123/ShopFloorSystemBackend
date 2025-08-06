const { Roles } = require("../../ORM/models");

const createNewRole = async (req, res) => {
  try {
    const { Name, Description } = req.body;

    // Validate required fields
    if (!Name) {
      return res.status(400).json({
        success: false,
        message: "Name is required",
      });
    }

    // Check if role with same name already exists
    const existingRole = await Roles.findOne({
      where: { Name },
    });

    if (existingRole) {
      return res.status(409).json({
        success: false,
        message: "Role with this name already exists",
      });
    }

    // Create new role
    const newRole = await Roles.create({
      Name,
      Description,
    });

    res.status(201).json({
      success: true,
      message: "Role created successfully",
      data: newRole,
    });
  } catch (error) {
    console.error("Error creating role:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create role",
      error: error.message,
    });
  }
};

module.exports = createNewRole;