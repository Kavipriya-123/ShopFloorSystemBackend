const { Departments, Employees } = require("../../ORM/models");

const deleteDepartment = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate department ID
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Department ID is required",
      });
    }

    // Check if department exists
    const existingDepartment = await Departments.findByPk(id, {
      include: [
        {
          model: Employees,
          as: "HOD",
          attributes: ["EmployeesId", "Name", "Email"],
        },
      ],
    });

    if (!existingDepartment) {
      return res.status(404).json({
        success: false,
        message: "Department not found",
      });
    }

    // Check if there are employees assigned to this department
    const employeesInDepartment = await Employees.findAll({
      where: { DepartmentsId: id },
      attributes: ["EmployeesId", "Name"],
    });

    if (employeesInDepartment.length > 0) {
      return res.status(409).json({
        success: false,
        message:
          "Cannot delete department. There are employees assigned to this department.",
        data: {
          employeeCount: employeesInDepartment.length,
          employees: employeesInDepartment,
        },
      });
    }

    // Store department info before deletion for response
    const departmentInfo = {
      DepartmentsId: existingDepartment.DepartmentsId,
      Name: existingDepartment.Name,
      HOD_EmployeesId: existingDepartment.HOD_EmployeesId,
      HOD: existingDepartment.HOD,
    };

    // Delete the department
    const deletedCount = await Departments.destroy({
      where: { DepartmentsId: id },
    });

    if (deletedCount === 0) {
      return res.status(500).json({
        success: false,
        message: "Failed to delete department",
      });
    }

    res.status(200).json({
      success: true,
      message: "Department deleted successfully",
      data: {
        deletedDepartment: departmentInfo,
        deletedAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("Error deleting department:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete department",
      error: error.message,
    });
  }
};

module.exports = deleteDepartment;
