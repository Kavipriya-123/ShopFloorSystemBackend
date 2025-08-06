const { Roles } = require("../../ORM/models");

const deleteRole = async (req, res) => {
  try {
    const { id } = req.params; // RolesId from URL

    // Check if role exists
    const role = await Roles.findByPk(id);
    if (!role) {
      return res.status(404).json({
        success: false,
        message: "Role not found",
      });
    }

    // Delete the role
    await role.destroy();

    res.status(200).json({
      success: true,
      message: "Role deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting role:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete role",
      error: error.message,
    });
  }
};

module.exports = deleteRole;