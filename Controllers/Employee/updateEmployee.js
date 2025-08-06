const { Employees } = require("../../ORM/models");

const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params; // EmployeeId from URL
    const {
      Name,
      Email,
      DepartmentsId,
      RolesId,
      Status,
      Password
    } = req.body;

    // Find existing employee
    const employee = await Employees.findByPk(id);
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    // Validate fields if they are provided
    if (Email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(Email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format",
      });
    }

    if (Status && !['active', 'inactive'].includes(Status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be either 'active' or 'inactive'",
      });
    }

    // Check for duplicate email (if changed)
    if (Email && Email !== employee.Email) {
      const existingEmployee = await Employees.findOne({
        where: { Email }
      });

      if (existingEmployee) {
        return res.status(409).json({
          success: false,
          message: "Another employee with this email already exists",
        });
      }
    }

    // Update employee
    await employee.update({
      Name: Name ?? employee.Name,
      Email: Email ?? employee.Email,
      DepartmentsId: DepartmentsId ?? employee.DepartmentsId,
      RolesId: RolesId ?? employee.RolesId,
      Status: Status ?? employee.Status,
      Password: Password ? Password : employee.Password // Only update if provided
    });

    res.status(200).json({
      success: true,
      message: "Employee updated successfully",
      data: {
        EmployeesId: employee.EmployeesId,
        Name: employee.Name,
        Email: employee.Email,
        DepartmentsId: employee.DepartmentsId,
        RolesId: employee.RolesId,
        Status: employee.Status,
        UpdatedAt: employee.UpdatedAt
      }
    });
  } catch (error) {
    console.error("Error updating employee:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update employee",
      error: error.message,
    });
  }
};

module.exports = updateEmployee;