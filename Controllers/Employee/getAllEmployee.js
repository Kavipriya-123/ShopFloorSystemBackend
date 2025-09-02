// const { Employees, Departments, Roles } = require("../../ORM/models");
// const { Op } = require("sequelize");

// const getAllEmployees = async (req, res) => {
//   try {
//     const { name, email, department, role, status } = req.query; // optional filters

//     // Build filter dynamically
//     const where = {};
//     if (name) {
//       where.Name = { [Op.like]: `%${name}%` };
//     }
//     if (email) {
//       where.Email = { [Op.like]: `%${email}%` };
//     }
//     if (status) {
//       where.Status = status;
//     }

//     // Include department and role filters
//     const include = [];
    
//     if (department) {
//       include.push({
//         model: Departments,
//         where: { DepartmentName: { [Op.like]: `%${department}%` }},
//         required: true
//       });
//     } else {
//       include.push({
//         model: Departments,
//         required: false
//       });
//     }

//     if (role) {
//       include.push({
//         model: Roles,
//         where: { RoleName: { [Op.like]: `%${role}%` }},
//         required: true
//       });
//     } else {
//       include.push({
//         model: Roles,
//         required: false
//       });
//     }

//     // Fetch employees with associations
//     const employees = await Employees.findAll({
//       where,
//       include,
//       order: [["CreatedAt", "DESC"]],
//       attributes: [
//         "EmployeesId",
//         "Name",
//         "Email",
//         "Status",
//         "CreatedAt",
//         "UpdatedAt",
//         "RolesId",
//       ],
//     });

//     res.status(200).json({
//       success: true,
//       message: "Employees fetched successfully",
//       count: employees.length,
//       data: employees,
//     });
//   } catch (error) {
//     console.error("Error fetching employees:", error);
//     res.status(500).json({
//       success: false,
//       message: "Failed to fetch employees",
//       error: error.message,
//     });
//   }
// };

// module.exports = getAllEmployees;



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
