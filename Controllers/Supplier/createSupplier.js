const { Suppliers } = require("../../ORM/models");

const createSupplier = async (req, res) => {
  try {
    const { SupplierName, SupplierLocation, ContactNumber, Email, SupplierCompanyName, CreatedBy } = req.body;

    if (!SupplierName || !ContactNumber || !CreatedBy) {
      return res.status(400).json({ error: "SupplierName, ContactNumber, and CreatedBy are required" });
    }

    const supplier = await Suppliers.create({
      SupplierName,
      SupplierLocation,
      ContactNumber,
      Email,
      SupplierCompanyName,
      CreatedBy,
      UpdatedBy: CreatedBy // Set UpdatedBy same as CreatedBy initially
    });

    res.status(201).json({
      message: "Supplier created successfully",
      data: supplier
    });
  } catch (error) {
    console.error("Error creating supplier:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = createSupplier;