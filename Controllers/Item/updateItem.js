const {
  Items,
  Quotations,
  PurchaseOrderFromCustomer,
  PurchaseOrderToSuplier,
  Departments,
  Tax,
} = require("../../ORM/models");

const updateItem = async (req, res) => {
  try {
    const { itemId } = req.params;
    const {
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

    // Validate item ID
    if (!itemId) {
      return res.status(400).json({
        success: false,
        message: "Item ID is required",
      });
    }

    // Check if item exists
    const existingItem = await Items.findByPk(itemId);
    if (!existingItem) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    // Validate Type if provided
    if (Type && !["RM", "CON", "Service"].includes(Type)) {
      return res.status(400).json({
        success: false,
        message: "Type must be one of: RM, CON, Service",
      });
    }

    // If DepartmentId is provided, verify the department exists
    if (DepartmentId) {
      const department = await Departments.findByPk(DepartmentId);
      if (!department) {
        return res.status(404).json({
          success: false,
          message: "Department not found",
        });
      }
    }

    // If QuotationId is provided, verify the quotation exists
    if (QuotationId) {
      const quotation = await Quotations.findByPk(QuotationId);
      if (!quotation) {
        return res.status(404).json({
          success: false,
          message: "Quotation not found",
        });
      }
    }

    // If POFromCustomerId is provided, verify the purchase order exists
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

    // If POToSuplierId is provided, verify the purchase order exists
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

    // If TaxId is provided, verify the tax exists
    if (TaxId) {
      const tax = await Tax.findByPk(TaxId);
      if (!tax) {
        return res.status(404).json({
          success: false,
          message: "Tax not found",
        });
      }
    }

    // Prepare update data
    const updateData = {};
    if (ItemDescription !== undefined)
      updateData.ItemDescription = ItemDescription;
    if (Code !== undefined) updateData.Code = Code;
    if (Units !== undefined) updateData.Units = Units;
    if (Stock !== undefined) updateData.Stock = Stock;
    if (Type !== undefined) updateData.Type = Type;
    if (Location !== undefined) updateData.Location = Location;
    if (UnitRate !== undefined) updateData.UnitRate = UnitRate;
    if (Amount !== undefined) updateData.Amount = Amount;
    if (QuotationQty !== undefined) updateData.QuotationQty = QuotationQty;
    if (PurchaseOrderFromCustomerQty !== undefined)
      updateData.PurchaseOrderFromCustomerQty = PurchaseOrderFromCustomerQty;
    if (PurchaseOrderToSuplierQty !== undefined)
      updateData.PurchaseOrderToSuplierQty = PurchaseOrderToSuplierQty;
    if (InternalWorkOrderQty !== undefined)
      updateData.InternalWorkOrderQty = InternalWorkOrderQty;
    if (ExternalWorkOrderQty !== undefined)
      updateData.ExternalWorkOrderQty = ExternalWorkOrderQty;
    if (DepartmentId !== undefined) updateData.DepartmentId = DepartmentId;
    if (QuotationId !== undefined) updateData.QuotationId = QuotationId;
    if (POFromCustomerId !== undefined)
      updateData.POFromCustomerId = POFromCustomerId;
    if (POToSuplierId !== undefined) updateData.POToSuplierId = POToSuplierId;
    if (TaxId !== undefined) updateData.TaxId = TaxId;

    // Update the item
    await Items.update(updateData, {
      where: { ItemId: itemId },
    });

    // Fetch the updated item with related details
    const updatedItem = await Items.findByPk(itemId, {
      include: [
        {
          model: Tax,
          as: "Tax",
          attributes: ["Id", "SGST", "CGST"],
          required: false,
        },
        {
          model: Departments,
          as: "Department",
          attributes: ["DepartmentsId", "Name"],
          required: false,
        },
        {
          model: Quotations,
          as: "Quotation",
          attributes: ["QId", "CustomerId", "GrandTotal", "DealStatus"],
        },
        {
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
        },
        {
          model: PurchaseOrderToSuplier,
          as: "Purchase Order To Supplier",
          attributes: ["PoId", "SupplierId", "GrandTotal", "DealStatus"],
          required: false,
        },
      ],
    });

    res.status(200).json({
      success: true,
      message: "Item updated successfully",
      data: updatedItem,
    });
  } catch (error) {
    console.error("Error updating item:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update item",
      error: error.message,
    });
  }
};

module.exports = updateItem;
