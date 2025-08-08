const { PurchaseRequests, Employees } = require("../../ORM/models");

const getPurchaseRequestById = async (req, res) => {
  try {
    const { PrfId } = req.params;

    const purchaseRequest = await PurchaseRequests.findByPk(PrfId, {
      include: [
        {
          model: Employees,
          as: "Requester",
          attributes: ["EmployeesId", "Name", "Email"]
        },
        {
          model: Employees,
          as: "Creator",
          attributes: ["EmployeesId", "Name", "Email"]
        },
        {
          model: Employees,
          as: "Updater",
          attributes: ["EmployeesId", "Name", "Email"]
        }
      ]
    });

    if (!purchaseRequest) {
      return res.status(404).json({ error: "Purchase request not found" });
    }

    res.status(200).json({
      message: "Purchase request retrieved successfully",
      data: purchaseRequest
    });
  } catch (error) {
    console.error("Error fetching purchase request:", error);
    res.status(500).json({ error: error.message });
  }
};

module.exports = getPurchaseRequestById;