const { Suppliers } = require("../../ORM/models");

const updateSupplier = async (req, res) => {
  try {
    const { id } = req.params;
    const { SupplierName, SupplierLocation, ContactNumber, Email, SupplierCompanyName, UpdatedBy } = req.body;

    if (!UpdatedBy) {
      return res.status(400).json({ error: "UpdatedBy is required" });
    }

    const supplierId = parseInt(id, 10);
    if (isNaN(supplierId)) {
      return res.status(400).json({
        success: false,
        error: "ValidationError",
        message: "Invalid Supplier ID format",
        details: "Supplier ID must be a valid number"
      });
    }

    const supplier = await Suppliers.findByPk(supplierId);
    if (!supplier) {
      return res.status(404).json({ error: "Supplier not found" });
    }

    await supplier.update({
      SupplierName: SupplierName || supplier.SupplierName,
      SupplierLocation: SupplierLocation || supplier.SupplierLocation,
      ContactNumber: ContactNumber || supplier.ContactNumber,
      Email: Email || supplier.Email,
      SupplierCompanyName: SupplierCompanyName || supplier.SupplierCompanyName,
      UpdatedBy
    });

    res.status(200).json({
      message: "Supplier updated successfully",
      data: supplier
    });
  } catch (error) {
    console.error("Error updating supplier:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = updateSupplier;