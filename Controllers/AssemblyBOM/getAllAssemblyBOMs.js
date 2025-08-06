const {
  AssemblyBOMs,
  Products,
  Customers,
  Employees,
} = require("../../ORM/models");

const getAllAssemblyBOMs = async (req, res) => {
  try {
    const boms = await AssemblyBOMs.findAll({
      include: [
        { model: Products, as: "Product" },
        { model: Customers, as: "Customer" },
        {
          model: Employees,
          as: "Creator",
          attributes: ["EmployeesId", "Name"],
        },
        {
          model: Employees,
          as: "Checker",
          attributes: ["EmployeesId", "Name"],
        },
        {
          model: Employees,
          as: "Approver",
          attributes: ["EmployeesId", "Name"],
        },
      ],
      order: [["CreatedAt", "DESC"]],
    });
    res.status(200).json({ success: true, data: boms });
  } catch (error) {
    res
      .status(500)
      .json({
        success: false,
        message: "Failed to fetch Assembly BOMs",
        error: error.message,
      });
  }
};

module.exports = getAllAssemblyBOMs;
