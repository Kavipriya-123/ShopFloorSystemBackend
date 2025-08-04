const { Enquiries, Employees, Customers } = require("../../ORM/models");

const createNewEnquiry = async (req, res) => {
  try {
    const {
      Date: enquiryDate,
      CustomerId,
      ProductDescription,
      EnquiryReference,
      ReviewId,
      QuatationReference,
      Remarks,
      CreatedBy,
      UpdatedBy,
    } = req.body;

    // Validate required fields
    if (!enquiryDate) {
      return res.status(400).json({
        success: false,
        message: "Date is required",
      });
    }

    if (!CustomerId) {
      return res.status(400).json({
        success: false,
        message: "Customer ID is required",
      });
    }

    if (!ReviewId) {
      return res.status(400).json({
        success: false,
        message: "Review ID is required",
      });
    }

    if (!["Pass", "Fail"].includes(ReviewId)) {
      return res.status(400).json({
        success: false,
        message: "Review ID must be either 'Pass' or 'Fail'",
      });
    }

    if (!CreatedBy) {
      return res.status(400).json({
        success: false,
        message: "CreatedBy is required",
      });
    }

    // Check if creator employee exists
    const creator = await Employees.findByPk(CreatedBy);
    if (!creator) {
      return res.status(404).json({
        success: false,
        message: "Creator employee not found",
      });
    }

    // If UpdatedBy is provided, check if the employee exists
    if (UpdatedBy) {
      const updater = await Employees.findByPk(UpdatedBy);
      if (!updater) {
        return res.status(404).json({
          success: false,
          message: "Updater employee not found",
        });
      }
    }

    // Create new enquiry
    const newEnquiry = await Enquiries.create({
      Date: new Date(enquiryDate),
      CustomerId,
      ProductDescription,
      EnquiryReference,
      ReviewId,
      QuatationReference,
      Remarks,
      CreatedBy,
      UpdatedBy: UpdatedBy || CreatedBy, // Use CreatedBy if UpdatedBy not provided
    });

    // Fetch the created enquiry with employee details
    const enquiryWithDetails = await Enquiries.findByPk(
      newEnquiry.EnquiryNumber,
      {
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
      }
    );

    res.status(201).json({
      success: true,
      message: "Enquiry created successfully",
      data: enquiryWithDetails,
    });
  } catch (error) {
    console.error("Error creating enquiry:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create enquiry",
      error: error.message,
    });
  }
};

module.exports = createNewEnquiry;
