// controllers/grn/createGRN.js
const { GRN, Items, Suppliers, PurchaseOrderFromCustomer, Employees } = require("../../ORM/models");

const createGRN = async (req, res) => {
  try {
    const {
      GRNDate,
      SupplierId,
      PoId,
      ItemId,
      QuantityReceived,
      UnitRate,
      TotalAmount,
      ReceivedBy,
      Status,
      Remarks,
      CreatedBy,
    } = req.body;
    const PurchaseOrderNo = PoId; // Aligning with GRN model field

    // Validate required fields
    if (!SupplierId) {
      return res.status(400).json({
        success: false,
        message: "Supplier ID is required",
      });
    }

    if (!PurchaseOrderNo) {
      return res.status(400).json({
        success: false,
        message: "Purchase Order Number is required",
      });
    }

    if (!ItemId) {
      return res.status(400).json({
        success: false,
        message: "Item ID is required",
      });
    }

    if (!QuantityReceived || QuantityReceived <= 0) {
      return res.status(400).json({
        success: false,
        message: "Valid Quantity Received is required",
      });
    }

    if (!UnitRate || UnitRate <= 0) {
      return res.status(400).json({
        success: false,
        message: "Valid Unit Rate is required",
      });
    }

    if (!ReceivedBy) {
      return res.status(400).json({
        success: false,
        message: "Received By is required",
      });
    }

    // Check if supplier exists
    const supplier = await Suppliers.findByPk(SupplierId);
    if (!supplier) {
      return res.status(404).json({
        success: false,
        message: "Supplier not found",
      });
    }

    // Check if purchase order exists
    const purchaseOrder = await PurchaseOrderFromCustomer.findByPk(PurchaseOrderNo);
    if (!purchaseOrder) {
      return res.status(404).json({
        success: false,
        message: "Purchase Order not found",
      });
    }

    // Check if item exists
    const item = await Items.findByPk(ItemId);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    // Check if employee (ReceivedBy) exists
    const employee = await Employees.findByPk(ReceivedBy);
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    // Create new GRN
    const newGRN = await GRN.create({
      GRNDate: GRNDate || new Date(),
      SupplierId,
      PurchaseOrderNo,
      ItemId,
      QuantityReceived,
      UnitRate,
      TotalAmount: TotalAmount || QuantityReceived * UnitRate,
      ReceivedBy,
      Status: Status || "Pending",
      Remarks,
      CreatedBy: CreatedBy || ReceivedBy,
    });

    // Update item stock
    await Items.update(
      {
        Stock: (item.Stock || 0) + QuantityReceived,
      },
      {
        where: { ItemId },
      }
    );

    // Fetch the created GRN with details
    const grnWithDetails = await GRN.findByPk(newGRN.GRNId, {
      include: [
        {
          model: Suppliers,
          as: "Supplier",
          attributes: ["SupplierId", "SupplierName", "SupplierLocation", "ContactNumber", "Email"],
        },
        {
          model: PurchaseOrderFromCustomer,
          as: "PurchaseOrder",
          attributes: ["PoId", "SupplierId"],
        },
        {
          model: Items,
          as: "Item",
          attributes: ["ItemId", "ItemDescription", "Units", "Stock", "Type", "Location"],
        },
        {
          model: Employees,
          as: "Receiver",
          attributes: ["EmployeesId", "Name", "Email"],
        },
        {
          model: Employees,
          as: "Creator",
          attributes: ["EmployeesId", "Name",  "Email"],
        },
      ],
    });

    res.status(201).json({
      success: true,
      message: "GRN created successfully",
      data: grnWithDetails,
    });
  } catch (error) {
    console.error("Error creating GRN:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create GRN",
      error: error.message,
    });
  }
};

module.exports = createGRN;