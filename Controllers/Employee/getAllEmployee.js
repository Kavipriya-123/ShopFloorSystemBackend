
const { Employees, Departments, Roles } = require("../../ORM/models");

const getAllEmployee = async (req, res) => {
  try {
    const employees = await Employees.findAll({
      include: [
        { model: Departments, attributes: ["DepartmentsId", "Name"] },
        { model: Roles, attributes: ["RolesId", "Name"] }
      ],
      attributes: [
        "EmployeesId",
        "Name",
        "Email",
        "DepartmentsId",
        "RolesId",
        "Status",
        "CreatedAt",
        "UpdatedAt"
      ],
      order: [["CreatedAt", "DESC"]],
    });

    res.status(200).json({
      success: true,
      message: "Employees fetched successfully",
      count: employees.length,
      data: employees,
    });
  } catch (error) {
    console.error("Error fetching employees:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch employees",
      error: error.message,
    });
  }
};

module.exports = getAllEmployee;
