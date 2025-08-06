const { Employees } = require("../../ORM/models");

const createNewEmployee = async (req, res) => {
  try {
    const {
      Name,
      Email,
      DepartmentsId,
      RolesId,
      Status,
      Password
    } = req.body;

    // Validate required fields
    if (!Name || !DepartmentsId || !RolesId || !Password) {
      return res.status(400).json({
        success: false,
        message: "Name, DepartmentsId, RolesId and Password are required",
      });
    }

    // Validate email (if provided)
    if (Email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(Email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format",
      });
    }

    // Validate status
    if (Status && !['active', 'inactive'].includes(Status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be either 'active' or 'inactive'",
      });
    }

    // Check if employee with same email already exists
    if (Email) {
      const existingEmployee = await Employees.findOne({
        where: { Email }
      });

      if (existingEmployee) {
        return res.status(409).json({
          success: false,
          message: "Employee with this email already exists",
        });
      }
    }

    // Create new employee
    const newEmployee = await Employees.create({
      Name,
      Email,
      DepartmentsId,
      RolesId,
      Status: Status || 'active',
      Password // Note: In production, you should hash this password before storing
    });

    res.status(201).json({
      success: true,
      message: "Employee created successfully",
      data: {
        EmployeesId: newEmployee.EmployeesId,
        Name: newEmployee.Name,
        Email: newEmployee.Email,
        DepartmentsId: newEmployee.DepartmentsId,
        RolesId: newEmployee.RolesId,
        Status: newEmployee.Status,
        CreatedAt: newEmployee.CreatedAt,
        UpdatedAt: newEmployee.UpdatedAt
      }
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