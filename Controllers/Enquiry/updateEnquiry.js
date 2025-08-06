const { Enquiries, Employees, Customers } = require("../../ORM/models");

const updateEnquiry = async (req, res) => {
  try {
    const { enquiryNumber } = req.params;
    const {
      Date: enquiryDate,
      CustomerId,
      ProductDescription,
      EnquiryReference,
      ReviewId,
      QuatationReference,
      Remarks,
      UpdatedBy,
      HasWorkOrder
    } = req.body;

    // Validate enquiry number
    if (!enquiryNumber) {
      return res.status(400).json({
        success: false,
        message: "Enquiry number is required",
      });
    }

    // Check if enquiry exists
    const existingEnquiry = await Enquiries.findByPk(enquiryNumber);
    if (!existingEnquiry) {
      return res.status(404).json({
        success: false,
        message: "Enquiry not found",
      });
    }

    // Validate at least one field is provided for update
    if (
      !enquiryDate &&
      !CustomerId &&
      !ProductDescription &&
      !EnquiryReference &&
      !ReviewId &&
      !QuatationReference &&
      !Remarks &&
      !UpdatedBy &&
      !HasWorkOrder
    ) {
      return res.status(400).json({
        success: false,
        message: "At least one field is required for update",
      });
    }

    // Validate ReviewId if provided
    if (ReviewId && !["Pass", "Fail"].includes(ReviewId)) {
      return res.status(400).json({
        success: false,
        message: "Review ID must be either 'Pass' or 'Fail'",
      });
    }

    // If UpdatedBy is provided, verify the employee exists
    if (UpdatedBy) {
      const updater = await Employees.findByPk(UpdatedBy);
      if (!updater) {
        return res.status(404).json({
          success: false,
          message: "Updater employee not found",
        });
      }
    }

    // Prepare update data
    const updateData = {};
    if (enquiryDate) updateData.Date = new Date(enquiryDate);
    if (CustomerId) updateData.CustomerId = CustomerId;
    if (ProductDescription !== undefined)
      updateData.ProductDescription = ProductDescription;
    if (EnquiryReference !== undefined)
      updateData.EnquiryReference = EnquiryReference;
    if (ReviewId) updateData.ReviewId = ReviewId;
    if (QuatationReference !== undefined)
      updateData.QuatationReference = QuatationReference;
    if (Remarks !== undefined) updateData.Remarks = Remarks;
    if (UpdatedBy) updateData.UpdatedBy = UpdatedBy;
    if (HasWorkOrder !== undefined) {
      updateData.HasWorkOrder = HasWorkOrder;
    }

    // Update the enquiry
    await Enquiries.update(updateData, {
      where: { EnquiryNumber: enquiryNumber },
    });

    // Fetch the updated enquiry with employee details
    const updatedEnquiry = await Enquiries.findByPk(enquiryNumber, {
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

    res.status(200).json({
      success: true,
      message: "Enquiry updated successfully",
      data: updatedEnquiry,
    });
  } catch (error) {
    console.error("Error updating enquiry:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update enquiry",
      error: error.message,
    });
  }
};

module.exports = updateEnquiry;
