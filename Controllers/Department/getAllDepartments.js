const { Departments } = require("../../ORM/models");

const getAllDepartments = async (req, res) => {
  try {
    const departments = await Departments.findAll({
      attributes: ["DepartmentsId", "Name", "HOD_EmployeesId", "CreatedAt"],
      include: [
        {
          model: require("../../ORM/models").Employees,
          as: "HOD",
          attributes: ["EmployeesId", "Name", "Email"],
        },
      ],
    });

    res.status(200).json({
      success: true,
      message: "Departments retrieved successfully",
      data: departments,
      count: departments.length,
    });
  } catch (error) {
    console.error("Error fetching departments:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve departments",
      error: error.message,
    });
  }
};

module.exports = getAllDepartments;
