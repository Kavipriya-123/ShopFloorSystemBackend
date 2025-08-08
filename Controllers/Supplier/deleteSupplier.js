const { Suppliers } = require("../../ORM/models");

const deleteSupplier = async (req, res) => {
  try {
    const { id } = req.params;
    const supplierId = parseInt(id, 10);
    const supplier = await Suppliers.findByPk(supplierId);
    if (!supplier) {
      return res.status(404).json({ error: "Supplier not found" });
    }

    await supplier.destroy();

    res.status(200).json({
      message: "Supplier deleted successfully"
    });
  } catch (error) {
    console.error("Error deleting supplier:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = deleteSupplier;