const { Enquiries, Employees, Customers } = require("../../ORM/models");
const { Op } = require("sequelize");

const getAllEnquiries = async (req, res) => {
  try {
    const { enquiryNumber, customerId, reviewId, startDate, endDate } =
      req.query; // optional filters

    // Build filter dynamically
    const where = {};

    if (enquiryNumber) {
      where.EnquiryNumber = enquiryNumber;
    }

    if (customerId) {
      where.CustomerId = customerId;
    }

    if (reviewId) {
      where.ReviewId = reviewId;
    }

    // Date range filter
    if (startDate || endDate) {
      where.Date = {};
      if (startDate) {
        where.Date[Op.gte] = new Date(startDate);
      }
      if (endDate) {
        where.Date[Op.lte] = new Date(endDate);
      }
    }

    // Fetch enquiries with related employee information
    const enquiries = await Enquiries.findAll({
      where,
      order: [["Date", "DESC"]],
      include: [
        {
          model: Employees,
          as: "Creator",
          attributes: ["EmployeesId", "Name", "Email"],
          required: false,
        },
        {
          model: Employees,
          as: "Updater",
          attributes: ["EmployeesId", "Name", "Email"],
          required: false,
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
          required: false,
        },
      ],
      attributes: [
        "EnquiryNumber",
        "Date",
        "CustomerId",
        "ProductDescription",
        "EnquiryReference",
        "ReviewId",
        "QuatationReference",
        "Remarks",
        "CreatedBy",
        "UpdatedBy",
        "CreatedAt",
        "UpdatedAt",
        "HasWorkOrder"
      ],
    });

    res.status(200).json({
      success: true,
      message: "Enquiries fetched successfully",
      count: enquiries.length,
      data: enquiries,
      filters: {
        enquiryNumber,
        customerId,
        reviewId,
        dateRange: { startDate, endDate },
      },
    });
  } catch (error) {
    console.error("Error fetching enquiries:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch enquiries",
      error: error.message,
    });
  }
};

module.exports = getAllEnquiries;
