const { Departments, Employees } = require("../../ORM/models");

const updateDepartment = async (req, res) => {
  try {
    const { id } = req.params;
    const { Name, HOD_EmployeesId } = req.body;

    // Validate department ID
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Department ID is required",
      });
    }

    // Check if department exists
    const existingDepartment = await Departments.findByPk(id);
    if (!existingDepartment) {
      return res.status(404).json({
        success: false,
        message: "Department not found",
      });
    }

    // Validate at least one field is provided for update
    if (Name === undefined && HOD_EmployeesId === undefined) {
  return res.status(400).json({
    success: false,
    message: "At least one field (Name or HOD_EmployeesId) is required for update",
  });
}

    // If HOD_EmployeesId is provided, verify the employee exists
    if (HOD_EmployeesId) {
      const employee = await Employees.findByPk(HOD_EmployeesId);
      if (!employee) {
        return res.status(404).json({
          success: false,
          message: "Employee not found with the provided HOD_EmployeesId",
        });
      }
    }

    // If Name is provided, check for duplicate names (excluding current department)
    if (Name && Name !== existingDepartment.Name) {
      const duplicateDepartment = await Departments.findOne({
        where: {
          Name: Name,
          DepartmentsId: { [require("sequelize").Op.ne]: id },
        },
      });

      if (duplicateDepartment) {
        return res.status(409).json({
          success: false,
          message: "Another department with this name already exists",
        });
      }
    }

    // Prepare update data
    const updateData = {};
    if (Name) updateData.Name = Name;

    // Explicitly allow null updates for HOD_EmployeesId
    if (HOD_EmployeesId !== undefined) {
      updateData.HOD_EmployeesId = HOD_EmployeesId;
    }


    // Update the department
    await Departments.update(updateData, {
      where: { DepartmentsId: id },
    });

    // Fetch the updated department with HOD details
    const updatedDepartment = await Departments.findByPk(id, {
      include: [
        {
          model: Employees,
          as: "HOD",
          attributes: ["EmployeesId", "Name", "Email"],
        },
      ],
    });

    res.status(200).json({
      success: true,
      message: "Department updated successfully",
      data: updatedDepartment,
    });
  } catch (error) {
    console.error("Error updating department:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update department",
      error: error.message,
    });
  }
};

module.exports = updateDepartment;
