const { Roles } = require("../../ORM/models");

const updateRole = async (req, res) => {
  try {
    const { id } = req.params; // RolesId from URL
    const { Name, Description } = req.body;

    // Find existing role
    const role = await Roles.findByPk(id);
    if (!role) {
      return res.status(404).json({
        success: false,
        message: "Role not found",
      });
    }

    // Prevent duplicate name (if changed)
    if (Name) {
      const existingRole = await Roles.findOne({
        where: {
          Name,
        },
      });

      if (existingRole && existingRole.RolesId !== role.RolesId) {
        return res.status(409).json({
          success: false,
          message: "Another role with this name already exists",
        });
      }
    }

    // Update role
    await role.update({
      Name: Name ?? role.Name,
      Description: Description ?? role.Description,
    });

    res.status(200).json({
      success: true,
      message: "Role updated successfully",
      data: role,
    });
  } catch (error) {
    console.error("Error updating role:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update role",
      error: error.message,
    });
  }
};

module.exports = updateRole;