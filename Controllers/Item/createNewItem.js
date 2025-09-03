const {
  Items,
  Quotations,
  PurchaseOrderFromCustomer,
  PurchaseOrderToSuplier,
  Departments,
  Tax,
} = require("../../ORM/models");

const createNewItem = async (req, res) => {
  try {
    const {
      ItemId,
      ItemDescription,
      Code,
      Units,
      Stock,
      Type,
      Location,
      UnitRate,
      Amount,
      QuotationQty,
      PurchaseOrderFromCustomerQty,
      PurchaseOrderToSuplierQty,
      InternalWorkOrderQty,
      ExternalWorkOrderQty,
      DepartmentId,
      QuotationId,
      POFromCustomerId,
      POToSuplierId,
      TaxId,
    } = req.body;

    // Validate required fields
    if (!ItemId) {
      return res.status(400).json({
        success: false,
        message: "Item ID is required",
      });
    }

    if (!Units) {
      return res.status(400).json({
        success: false,
        message: "Units is required",
      });
    }

    if (!Type || !["RM", "CON", "Service"].includes(Type)) {
      return res.status(400).json({
        success: false,
        message: "Type is required and must be one of: RM, CON, Service",
      });
    }

    if (!UnitRate) {
      return res.status(400).json({
        success: false,
        message: "Unit Rate is required",
      });
    }

    if (!QuotationId) {
      return res.status(400).json({
        success: false,
        message: "Quotation ID is required",
      });
    }

    // Check if quotation exists
    const quotation = await Quotations.findByPk(QuotationId);
    if (!quotation) {
      return res.status(404).json({
        success: false,
        message: "Quotation not found",
      });
    }

    // If DepartmentId is provided, validate that the department exists
    if (DepartmentId) {
      const department = await Departments.findByPk(DepartmentId);
      if (!department) {
        return res.status(404).json({
          success: false,
          message: "Department not found",
        });
      }
    }

    // If POFromCustomerId is provided, validate that the purchase order exists
    if (POFromCustomerId) {
      const purchaseOrder = await PurchaseOrderFromCustomer.findByPk(
        POFromCustomerId
      );
      if (!purchaseOrder) {
        return res.status(404).json({
          success: false,
          message: "Purchase Order From Customer not found",
        });
      }
    }

    // If POToSuplierId is provided, validate that the purchase order exists
    if (POToSuplierId) {
      const purchaseOrder = await PurchaseOrderToSuplier.findByPk(
        POToSuplierId
      );
      if (!purchaseOrder) {
        return res.status(404).json({
          success: false,
          message: "Purchase Order To Supplier not found",
        });
      }
    }

    // If TaxId is provided, validate that the tax exists
    if (TaxId) {
      const tax = await Tax.findByPk(TaxId);
      if (!tax) {
        return res.status(404).json({
          success: false,
          message: "Tax not found",
        });
      }
    }

    // Create new item
    const newItem = await Items.create({
      ItemId,
      ItemDescription,
      Code,
      Units,
      Stock,
      Type,
      Location,
      UnitRate,
      Amount,
      QuotationQty,
      PurchaseOrderFromCustomerQty,
      PurchaseOrderToSuplierQty,
      InternalWorkOrderQty,
      ExternalWorkOrderQty,
      DepartmentId,
      QuotationId,
      POFromCustomerId,
      POToSuplierId,
      TaxId,
    });

    // Prepare includes array
    const includes = [
      {
        model: Tax,
        as: "Tax",
        attributes: ["Id", "SGST", "CGST"],
        required: false,
      },
      {
        model: Quotations,
        as: "Quotation",
        attributes: ["QId", "CustomerId", "GrandTotal", "DealStatus"],
      },
    ];

    // Add Department include if DepartmentId exists
    if (DepartmentId) {
      includes.push({
        model: Departments,
        as: "Department",
        attributes: ["DepartmentsId", "Name"],
        required: false,
      });
    }

    // Add Purchase Order From Customer include if POFromCustomerId exists
    if (POFromCustomerId) {
      includes.push({
        model: PurchaseOrderFromCustomer,
        as: "Purchase Order From Customer",
        attributes: [
          "PoId",
          "CustomerId",
          "SupplierId",
          "GrandTotal",
          "DealStatus",
          "OrderConfirmation",
        ],
        required: false,
      });
    }

    // Add Purchase Order To Supplier include if POToSuplierId exists
    if (POToSuplierId) {
      includes.push({
        model: PurchaseOrderToSuplier,
        as: "Purchase Order To Supplier",
        attributes: ["PoId", "SupplierId", "GrandTotal", "DealStatus"],
        required: false,
      });
    }

    // Fetch the created item with details
    const itemWithDetails = await Items.findByPk(newItem.ItemId, {
      include: includes,
    });

    res.status(201).json({
      success: true,
      message: "Item created successfully",
      data: itemWithDetails,
    });
  } catch (error) {
    console.error("Error creating item:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create item",
      error: error.message,
    });
  }
};

module.exports = createNewItem;
