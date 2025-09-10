// controllers/grn/getGRNById.js
const { GRN, Suppliers, PurchaseOrderFromCustomer, Items, Employees } = require("../../ORM/models");

const getGRNById = async (req, res) => {
  try {
    const { id } = req.params;

    // Fetch GRN with related information
    const grn = await GRN.findByPk(id, {
      include: [
        {
          model: Suppliers,
          as: "Supplier",
          attributes: ["SupplierId", "SupplierName", "SupplierLocation", "ContactNumber", "Email"],
        },
        {
          model: PurchaseOrderFromCustomer,
          as: "PurchaseOrder",
          attributes: ["PoId", "SupplierId"],
        },
        {
          model: Items,
          as: "Item",
          attributes: ["ItemId", "ItemDescription", "Units", "Stock", "Type", "Location", "UnitRate"],
        },
        {
          model: Employees,
          as: "Receiver",
          attributes: ["EmployeesId", "Name", "Email"],
        },
        {
          model: Employees,
          as: "Creator",
          attributes: ["EmployeesId", "First","Email"],
        },
        {
          model: Employees,
          as: "Updater",
          attributes: ["EmployeesId", "FirstName", "LastName", "Email"],
        },
      ],
    });

    if (!grn) {
      return res.status(404).json({
        success: false,
        message: "GRN not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "GRN retrieved successfully",
      data: grn,
    });
  } catch (error) {
    console.error("Error fetching GRN:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve GRN",
      error: error.message,
    });
  }
};

module.exports = getGRNById;