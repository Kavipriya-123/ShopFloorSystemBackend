const { Customers } = require("../../ORM/models");

const createNewCustomer = async (req, res) => {
  try {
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

    // Validate required fields
    if (!CustomerName || !CustomerLocation || !ContactNumber) {
  return res.status(400).json({
    success: false,
    message: "CustomerName, CustomerLocation, and ContactNumber are required",
  });
}

if (!Pincode || !State || !BillingAddress || !ShippingAddress) {
  return res.status(400).json({
    success: false,
    message: "Pincode, State, BillingAddress, and ShippingAddress are required",
  });
}

if (!GSTNumber || SGST == null || CGST == null) {
  return res.status(400).json({
    success: false,
    message: "GSTNumber, SGST, and CGST are required",
  });
}


    // Validate contact number (simple numeric check)
    if (!/^[0-9]{10,15}$/.test(ContactNumber)) {
      return res.status(400).json({
        success: false,
        message: "ContactNumber must be between 10–15 digits",
      });
    }

    // Validate email (if provided)
    if (Email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(Email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format",
      });
    }

    // Check if customer with same name & location already exists
    const existingCustomer = await Customers.findOne({
      where: { CustomerName, CustomerLocation },
    });

    if (existingCustomer) {
      return res.status(409).json({
        success: false,
        message: "Customer with this name and location already exists",
      });
    }

    // Create new customer
    const newCustomer = await Customers.create({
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
    });

    res.status(201).json({
      success: true,
      message: "Customer created successfully",
      data: newCustomer,
    });
  } catch (error) {
    console.error("Error creating customer:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create customer",
      error: error.message,
    });
  }
};

module.exports = createNewCustomer;
