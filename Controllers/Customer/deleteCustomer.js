const { Customers } = require("../../ORM/models");

const deleteCustomer = async (req, res) => {
  try {
    const { id } = req.params; // CustomerId from URL

    // Check if customer exists
    const customer = await Customers.findByPk(id);
    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    // Delete the customer
    await customer.destroy();

    res.status(200).json({
      success: true,
      message: "Customer deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting customer:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete customer",
      error: error.message,
    });
  }
};

module.exports = deleteCustomer;
