const {
  MBOMs,
  Products,
  Customers,
  Employees,
  AssemblyBOMs,
} = require("../../ORM/models");

const getMBOMById = async (req, res) => {
  try {
    const { mbomId } = req.params;
    if (!mbomId)
      return res.status(400).json({ success: false, message: "MBOM ID is required" });

    const mbom = await MBOMs.findByPk(mbomId, {
      include: [
        { model: AssemblyBOMs, as: "AssemblyBOM" },
        { model: Products, as: "Product" },
        { model: Customers, as: "Customer" },
        { model: Employees, as: "Creator", attributes: ["EmployeesId", "Name"] },
        { model: Employees, as: "Checker", attributes: ["EmployeesId", "Name"] },
        { model: Employees, as: "Approver", attributes: ["EmployeesId", "Name"] },
      ],
    });

    if (!mbom)
      return res.status(404).json({ success: false, message: "MBOM not found" });

    res.status(200).json({ success: true, data: mbom });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch MBOM",
      error: error.message,
    });
  }
};

module.exports = getMBOMById;
