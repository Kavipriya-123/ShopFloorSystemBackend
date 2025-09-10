// controllers/grn/updateGRN.js
const { GRN, Items, Suppliers, PurchaseOrderFromCustomer, Employees } = require("../../ORM/models");

const updateGRN = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      GRNDate,
      SupplierId,
      PurchaseOrderNo,
      ItemId,
      QuantityReceived,
      UnitRate,
      TotalAmount,
      ReceivedBy,
      Status,
      Remarks,
      UpdatedBy,
    } = req.body;

    // Check if GRN exists
    const existingGRN = await GRN.findByPk(id);
    if (!existingGRN) {
      return res.status(404).json({
        success: false,
        message: "GRN not found",
      });
    }

    // Validate SupplierId if provided
    if (SupplierId) {
      const supplier = await Suppliers.findByPk(SupplierId);
      if (!supplier) {
        return res.status(404).json({
          success: false,
          message: "Supplier not found",
        });
      }
    }

    // Validate PurchaseOrderNo if provided
    if (PurchaseOrderNo) {
      const purchaseOrder = await PurchaseOrderFromCustomer.findByPk(PurchaseOrderNo);
      if (!purchaseOrder) {
        return res.status(404).json({
          success: false,
          message: "Purchase Order not found",
        });
      }
    }

    // Validate ItemId if provided
    if (ItemId) {
      const item = await Items.findByPk(ItemId);
      if (!item) {
        return res.status(404).json({
          success: false,
          message: "Item not found",
        });
      }
    }

    // Validate ReceivedBy if provided
    if (ReceivedBy) {
      const employee = await Employees.findByPk(ReceivedBy);
      if (!employee) {
        return res.status(404).json({
          success: false,
          message: "Employee not found",
        });
      }
    }

    // Calculate quantity difference for stock adjustment
    let quantityDifference = 0;
    if (QuantityReceived && QuantityReceived !== existingGRN.QuantityReceived) {
      quantityDifference = QuantityReceived - existingGRN.QuantityReceived;
    }

    // Update GRN
    const updatedGRN = await existingGRN.update({
      GRNDate: GRNDate || existingGRN.GRNDate,
      SupplierId: SupplierId || existingGRN.SupplierId,
      PurchaseOrderNo: PurchaseOrderNo || existingGRN.PurchaseOrderNo,
      ItemId: ItemId || existingGRN.ItemId,
      QuantityReceived: QuantityReceived || existingGRN.QuantityReceived,
      UnitRate: UnitRate || existingGRN.UnitRate,
      TotalAmount: TotalAmount || (QuantityReceived || existingGRN.QuantityReceived) * (UnitRate || existingGRN.UnitRate),
      ReceivedBy: ReceivedBy || existingGRN.ReceivedBy,
      Status: Status || existingGRN.Status,
      Remarks: Remarks !== undefined ? Remarks : existingGRN.Remarks,
      UpdatedBy: UpdatedBy || existingGRN.UpdatedBy,
    });

    // Update item stock if quantity changed
    if (quantityDifference !== 0) {
      const itemIdToUpdate = ItemId || existingGRN.ItemId;
      const item = await Items.findByPk(itemIdToUpdate);
      
      if (item) {
        await Items.update(
          {
            Stock: (item.Stock || 0) + quantityDifference,
          },
          {
            where: { ItemId: itemIdToUpdate },
          }
        );
      }
    }

    // Fetch the updated GRN with details
    const grnWithDetails = await GRN.findByPk(id, {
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
          attributes: ["EmployeesId", "Name",  "Email"],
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

    res.status(200).json({
      success: true,
      message: "GRN updated successfully",
      data: grnWithDetails,
    });
  } catch (error) {
    console.error("Error updating GRN:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update GRN",
      error: error.message,
    });
  }
};

module.exports = updateGRN;