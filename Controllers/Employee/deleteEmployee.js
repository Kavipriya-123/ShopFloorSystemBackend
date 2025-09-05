
const { Employees } = require("../../ORM/models");

const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const employee = await Employees.findByPk(id);
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    // Prevent deleting HOD
    const isHOD = await employee.getLeadsDepartment();
    if (isHOD) {
      return res.status(400).json({
        success: false,
        message: "Cannot delete employee who is HOD of a department",
      });
    }

    await employee.destroy();

    res.status(200).json({
      success: true,
      message: "Employee deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting employee:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete employee",
      error: error.message,
    });
  }
};

module.exports = deleteEmployee;




