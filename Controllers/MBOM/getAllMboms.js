const {
  MBOMs,
  Products,
  Customers,
  Employees,
  AssemblyBOMs,
} = require("../../ORM/models");

const getAllMBOMs = async (req, res) => {
  try {
    const mboms = await MBOMs.findAll({
      include: [
        { model: AssemblyBOMs, as: "AssemblyBOM" },
        { model: Products, as: "Product" },
        { model: Customers, as: "Customer" },
        { model: Employees, as: "Creator", attributes: ["EmployeesId", "Name"] },
        { model: Employees, as: "Checker", attributes: ["EmployeesId", "Name"] },
        { model: Employees, as: "Approver", attributes: ["EmployeesId", "Name"] },
      ],
      order: [["CreatedAt", "DESC"]],
    });
    res.status(200).json({ success: true, data: mboms });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch MBOMs",
      error: error.message,
    });
  }
};

module.exports = getAllMBOMs;
