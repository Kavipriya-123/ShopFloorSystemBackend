const {
  PurchaseOrders,
  Enquiries,
  PurchaseRequests,
  WorkOrders,
  Suppliers,
  Employees,
} = require("../../ORM/models");

const getPurchaseOrderById = async (req, res) => {
  try {
    const { PurchaseOrderNo } = req.params;

    const purchaseOrder = await PurchaseOrders.findByPk(PurchaseOrderNo, {
      include: [
        {
          model: Enquiries,
          as: "Enquiry",
          attributes: ["EnquiryNumber", "CustomerId", "Date"],
        },
        {
          model: PurchaseRequests,
          as: "PurchaseRequest",
          attributes: ["PrfId", "PartCode", "PartDescription", "Quantity"],
        },
        {
          model: WorkOrders,
          as: "WorkOrder",
          attributes: ["WorkOrderNo", "ProductId", "Quantity", "DueDate"],
        },
        {
          model: Suppliers,
          as: "Supplier",
          attributes: ["SupplierId", "SupplierName", "ContactNumber"],
        },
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
      ],
    });

    if (!purchaseOrder) {
      return res.status(404).json({ error: "Purchase order not found" });
    }

    res.status(200).json({
      message: "Purchase order retrieved successfully",
      data: purchaseOrder,
    });
  } catch (error) {
    console.error("Error fetching purchase order:", error);
    res.status(500).json({ error: error.message });
  }
};

module.exports = getPurchaseOrderById;
