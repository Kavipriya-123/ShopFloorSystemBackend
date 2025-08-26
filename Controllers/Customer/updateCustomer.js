const { Customers } = require("../../ORM/models");

const updateCustomer = async (req, res) => {
  try {
    const { id } = req.params; // CustomerId from URL
    const {
      CustomerName,
      CustomerLocation,
      CustomerWindow,
      ContactNumber,
      Email,
      Remarks,
      Pincode,
      State,
      BillingAddress,
      ShippingAddress,
      GSTNumber,
      SGST,
      CGST, 
    } = req.body;

    // Find existing customer
    const customer = await Customers.findByPk(id);
    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    // Validate fields if they are provided
    if (ContactNumber && !/^[0-9]{10,15}$/.test(ContactNumber)) {
      return res.status(400).json({
        success: false,
        message: "ContactNumber must be between 10–15 digits",
      });
    }

    if (Email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(Email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format",
      });
    }

    // Prevent duplicate name/location (if changed)
    if (CustomerName || CustomerLocation) {
      const existingCustomer = await Customers.findOne({
        where: {
          CustomerName: CustomerName || customer.CustomerName,
          CustomerLocation: CustomerLocation || customer.CustomerLocation,
        },
      });

      if (existingCustomer && existingCustomer.CustomerId !== customer.CustomerId) {
        return res.status(409).json({
          success: false,
          message: "Another customer with this name and location already exists",
        });
      }
    }

    // Update customer
    await customer.update({
      CustomerName: CustomerName ?? customer.CustomerName,
      CustomerLocation: CustomerLocation ?? customer.CustomerLocation,
      CustomerWindow: CustomerWindow ?? customer.CustomerWindow,
      ContactNumber: ContactNumber ?? customer.ContactNumber,
      Email: Email ?? customer.Email,
      Remarks: Remarks ?? customer.Remarks,
      Pincode: Pincode ?? customer.Pincode,
      State: State ?? customer.State,
      BillingAddress: BillingAddress ?? customer.BillingAddress,
      ShippingAddress: ShippingAddress ?? customer.ShippingAddress,
      GSTNumber: GSTNumber ?? customer.GSTNumber,
      SGST: SGST ?? customer.SGST,
      CGST: CGST ?? customer.CGST,
    });

    res.status(200).json({
      success: true,
      message: "Customer updated successfully",
      data: customer,
    });
  } catch (error) {
    console.error("Error updating customer:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update customer",
      error: error.message,
    });
  }
};

module.exports = updateCustomer;
