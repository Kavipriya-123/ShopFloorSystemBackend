const { Employees } = require("../../ORM/models");
const bcrypt = require("bcrypt");

const createNewEmployee = async (req, res) => {
  try {
    const {
      EmployeesId,
      Name,
      Email,
      DepartmentsId,
      RolesId,
      Status,
      Password
    } = req.body;

    // Validate required fields
    if (!EmployeesId || !Name || !DepartmentsId || !RolesId || !Password) {
      return res.status(400).json({
        success: false,
        message: "EmployeesId, Name, DepartmentsId, RolesId and Password are required",
      });
    }

    // Validate email format
    if (Email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(Email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format",
      });
    }

    // Validate password strength (optional but recommended)
    if (Password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters long",
      });
    }

    // Check if employee ID exists
    const existingEmployeeId = await Employees.findByPk(EmployeesId);
    if (existingEmployeeId) {
      return res.status(409).json({
        success: false,
        message: "Employee with this ID already exists",
      });
    }

    // Check if email already exists
    if (Email) {
      const existingEmployee = await Employees.findOne({ where: { Email } });
      if (existingEmployee) {
        return res.status(409).json({
          success: false,
          message: "Employee with this email already exists",
        });
      }
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(Password, saltRounds);

    // Create employee
    const newEmployee = await Employees.create({
      EmployeesId,
      Name,
      Email,
      DepartmentsId,
      RolesId,
      Status: Status || "active",
      Password: hashedPassword
    });

    // Remove password from response for security
    const employeeResponse = { ...newEmployee.toJSON() };
    delete employeeResponse.Password;

    res.status(201).json({
      success: true,
      message: "Employee created successfully",
      data: employeeResponse,
    });
  } catch (error) {
    console.error("Error creating employee:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create employee",
      error: error.message,
    });
  }
};

module.exports = createNewEmployee;