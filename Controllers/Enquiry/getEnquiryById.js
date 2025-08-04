const { Enquiries, Employees, Customers } = require("../../ORM/models");

const getEnquiryById = async (req, res) => {
  try {
    const { enquiryNumber } = req.params;

    // Validate enquiry number
    if (!enquiryNumber) {
      return res.status(400).json({
        success: false,
        message: "Enquiry number is required",
      });
    }

    // Fetch enquiry with employee details
    const enquiry = await Enquiries.findByPk(enquiryNumber, {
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
        {
          model: Customers,
          as: "Customer",
          attributes: [
            "CustomerId",
            "CustomerName",
            "CustomerLocation",
            "ContactNumber",
            "Email",
          ],
        },
      ],
    });

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: "Enquiry not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Enquiry fetched successfully",
      data: enquiry,
    });
  } catch (error) {
    console.error("Error fetching enquiry:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch enquiry",
      error: error.message,
    });
  }
};

module.exports = getEnquiryById;
