const { Departments, Employees } = require("../../ORM/models");

const createNewDepartment = async (req, res) => {
  try {
    const { Name, HOD_EmployeesId } = req.body;

    // Validate required fields
    if (!Name) {
      return res.status(400).json({
        success: false,
        message: "Department name is required",
      });
    }

    // if (!HOD_EmployeesId) {
    //   return res.status(400).json({
    //     success: false,
    //     message: "HOD Employee ID is required",
    //   });
    // }

    // Check if employee exists
    // const employee = await Employees.findByPk(HOD_EmployeesId);
    // if (!employee) {
    //   return res.status(404).json({
    //     success: false,
    //     message: "Employee not found with the provided HOD_EmployeesId",
    //   });
    // }

    // Check if department name already exists
    const existingDepartment = await Departments.findOne({
      where: { Name: Name },
    });

    // if (existingDepartment) {
    //   return res.status(409).json({
    //     success: false,
    //     message: "Department with this name already exists",
    //   });
    // }

    // Create new department
    const newDepartment = await Departments.create({
      Name,
      HOD_EmployeesId,
      CreatedAt: new Date.now(),
    });

    // Fetch the created department with HOD details
    const departmentWithHOD = await Departments.findByPk(
      newDepartment.DepartmentsId,
      {
        include: [
          {
            model: Employees,
            as: "HOD",
            attributes: ["EmployeesId", "Name", "Email"],
          },
        ],
      }
    );

    res.status(201).json({
      success: true,
      message: "Department created successfully",
      data: departmentWithHOD,
    });
  } catch (error) {
    console.error("Error creating department:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create department",
      error: error.message,
    });
  }
};

module.exports = createNewDepartment;
