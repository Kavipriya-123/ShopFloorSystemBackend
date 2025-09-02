const { Employees } = require("../../ORM/models");
const bcrypt = require("bcrypt");

const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const { Name, Email, DepartmentsId, RolesId, Status, Password } = req.body;

    const employee = await Employees.findByPk(id);
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    // Validate email format
    if (Email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(Email)) {
      return res.status(400).json({ success: false, message: "Invalid email format" });
    }

    // Validate status
    if (Status && !["active", "inactive"].includes(Status)) {
      return res.status(400).json({ success: false, message: "Invalid status value" });
    }

    // Validate password strength if provided (optional but recommended)
    if (Password && Password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters long",
      });
    }

    // Check email uniqueness
    if (Email && Email !== employee.Email) {
      const existing = await Employees.findOne({ where: { Email } });
      if (existing) {
        return res.status(409).json({
          success: false,
          message: "Another employee with this email already exists",
        });
      }
    }

    // Prepare update data
    const updateData = {
      Name: Name ?? employee.Name,
      Email: Email ?? employee.Email,
      DepartmentsId: DepartmentsId ?? employee.DepartmentsId,
      RolesId: RolesId ?? employee.RolesId,
      Status: Status ?? employee.Status,
    };

    // Only hash password if it's provided and different from current
    if (Password) {
      const saltRounds = 10;
      updateData.Password = await bcrypt.hash(Password, saltRounds);
    } else {
      updateData.Password = employee.Password;
    }

    await employee.update(updateData);

    // Remove password from response for security
    const employeeResponse = { ...employee.toJSON() };
    delete employeeResponse.Password;

    res.status(200).json({
      success: true,
      message: "Employee updated successfully",
      data: employeeResponse,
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