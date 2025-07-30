const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { Employees, Departments, Roles } = require("../ORM/models");

const login = async (req, res) => {
  try {
    const { employeeId, password } = req.body;

    // Validate required fields
    if (!employeeId) {
      return res.status(400).json({
        success: false,
        message: "Employee ID is required",
      });
    }

    if (!password) {
      return res.status(400).json({
        success: false,
        message: "Password is required",
      });
    }

    // Find employee by ID with related department and role information
    const employee = await Employees.findOne({
      where: { EmployeesId: employeeId },
      include: [
        {
          model: Departments,
          attributes: ["DepartmentsId", "Name"],
        },
        {
          model: Roles,
          attributes: ["RolesId", "Name", "Description"],
        },
      ],
      attributes: [
        "EmployeesId",
        "Name",
        "Email",
        "Password",
        "Status",
        "DepartmentsId",
        "RolesId",
      ],
    });

    // Check if employee exists
    if (!employee) {
      return res.status(401).json({
        success: false,
        message: "Invalid employee ID or password",
      });
    }

    // Check if employee account is active
    if (employee.Status !== "active") {
      return res.status(403).json({
        success: false,
        message: "Employee account is inactive. Please contact administrator.",
      });
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, employee.Password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid employee ID or password",
      });
    }

    // Generate JWT token
    const tokenPayload = {
      employeeId: employee.EmployeesId,
      name: employee.Name,
      email: employee.Email,
      departmentId: employee.DepartmentsId,
      roleId: employee.RolesId,
      status: employee.Status,
    };

    // JWT secret should be in environment variables
    const jwtSecret = process.env.JWT_SECRET || "your-default-secret-key";
    const token = jwt.sign(tokenPayload, jwtSecret, {
      expiresIn: process.env.JWT_EXPIRES_IN || "24h",
      issuer: "SFCS-Jigani-Backend",
    });

    // Prepare response data (exclude password)
    const employeeData = {
      employeeId: employee.EmployeesId,
      name: employee.Name,
      email: employee.Email,
      status: employee.Status,
      department: employee.Department,
      role: employee.Role,
      loginTime: new Date().toISOString(),
    };

    // Send success response
    res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        employee: employeeData,
        token: token,
        tokenType: "Bearer",
        expiresIn: process.env.JWT_EXPIRES_IN || "24h",
      },
    });

    // Log successful login (optional)
    console.log(
      `Employee ${employee.EmployeesId} (${
        employee.Name
      }) logged in at ${new Date().toISOString()}`
    );
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error during login",
      error: error.message,
    });
  }
};

module.exports = login;
