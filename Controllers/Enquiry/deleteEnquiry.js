const { Enquiries, Employees, Customers } = require("../../ORM/models");

const deleteEnquiry = async (req, res) => {
  try {
    const { enquiryNumber } = req.params;

    // Validate enquiry number
    if (!enquiryNumber) {
      return res.status(400).json({
        success: false,
        message: "Enquiry number is required",
      });
    }

    // Check if enquiry exists and get details before deletion
    const existingEnquiry = await Enquiries.findByPk(enquiryNumber, {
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

    if (!existingEnquiry) {
      return res.status(404).json({
        success: false,
        message: "Enquiry not found",
      });
    }

    // Store enquiry info before deletion for response
    const enquiryInfo = {
      EnquiryNumber: existingEnquiry.EnquiryNumber,
      Date: existingEnquiry.Date,
      CustomerId: existingEnquiry.CustomerId,
      ProductDescription: existingEnquiry.ProductDescription,
      ReviewId: existingEnquiry.ReviewId,
      Creator: existingEnquiry.Creator,
      Updater: existingEnquiry.Updater,
    };

    // Delete the enquiry
    const deletedCount = await Enquiries.destroy({
      where: { EnquiryNumber: enquiryNumber },
    });

    if (deletedCount === 0) {
      return res.status(500).json({
        success: false,
        message: "Failed to delete enquiry",
      });
    }

    res.status(200).json({
      success: true,
      message: "Enquiry deleted successfully",
      data: {
        deletedEnquiry: enquiryInfo,
        deletedAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("Error deleting enquiry:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete enquiry",
      error: error.message,
    });
  }
};

module.exports = deleteEnquiry;
