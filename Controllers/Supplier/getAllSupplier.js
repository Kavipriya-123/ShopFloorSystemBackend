


const { Suppliers } = require("../../ORM/models");

const getAllSuppliers = async (req, res) => {
  try {
    const suppliers = await Suppliers.findAll({
      order: [["SupplierName", "ASC"]]
    });

    res.status(200).json({
      message: "Suppliers retrieved successfully",
      data: suppliers
    });
  } catch (error) {
    console.error("Error fetching suppliers:", error);
    res.status(500).json({ error: error });
  }
};

module.exports = getAllSuppliers;
