const { Customers } = require("../../ORM/models");
const { Op } = require("sequelize");

const getAllCustomers = async (req, res) => {
  try {
    const { name, location } = req.query; // optional filters

    // Build filter dynamically
    const where = {};
    if (name) {
      where.CustomerName = { [Op.like]: `%${name}%` };
    }
    if (location) {
      where.CustomerLocation = { [Op.like]: `%${location}%` };
    }

    // Fetch customers
    const customers = await Customers.findAll({
      where,
      order: [["CreatedAt", "DESC"]],
      attributes: [
        "CustomerId",
        "CustomerName",
        "CustomerLocation",
        "CustomerWindow",
        "ContactNumber",
        "Email",
        "Remarks",
        "Pincode",
        "State",
        "BillingAddress",
        "ShippingAddress",
        "GSTNumber",
        "SGST",
        "CGST",
        "CreatedAt",
        "UpdatedAt",
      ],
    });

    res.status(200).json({
      success: true,
      message: "Customers fetched successfully",
      count: customers.length,
      data: customers,
    });
  } catch (error) {
    console.error("Error fetching customers:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch customers",
      error: error.message,
    });
  }
};

module.exports = getAllCustomers;
