const { Suppliers, Employees } = require("../../ORM/models");

const getSupplierById = async (req, res) => {
  try {
    const { supplierId } = req.params;

    // Validate supplier ID
    if (!supplierId) {
      return res.status(400).json({
        success: false,
        message: "Supplier ID is required",
      });
    }

    // Fetch supplier with creator and updater details
    const supplier = await Suppliers.findByPk(supplierId, {
      include: [
        {
          model: Employees,
          as: "Creator",
          attributes: ["EmployeesId", "Name", "Email"],
        },
        {
          model: Employees,
          as: "Updater",
          attributes: ["EmployeesId", "Name", "Email"],
        },
      ],
    });

    if (!supplier) {
      return res.status(404).json({
        success: false,
        message: "Supplier not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Supplier fetched successfully",
      data: supplier,
    });
  } catch (error) {
    console.error("Error fetching supplier:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch supplier",
      error: error.message,
    });
  }
};

module.exports = getSupplierById;
