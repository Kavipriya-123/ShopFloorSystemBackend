// controllers/grn/getAllGRNs.js
const { GRN, Suppliers, PurchaseOrderFromCustomer, Items, Employees } = require("../../ORM/models");
const { Op } = require("sequelize");

const getAllGRNs = async (req, res) => {
  try {
    const { 
      supplierId, 
      purchaseOrderNo, 
      itemId, 
      status, 
      startDate, 
      endDate,
      page = 1,
      limit = 10
    } = req.query;

    // Build filter dynamically
    const where = {};
    const offset = (page - 1) * limit;

    if (supplierId) {
      where.SupplierId = supplierId;
    }

    if (purchaseOrderNo) {
      where.PurchaseOrderNo = purchaseOrderNo;
    }

    if (itemId) {
      where.ItemId = itemId;
    }

    if (status) {
      where.Status = status;
    }

    if (startDate && endDate) {
      where.GRNDate = {
        [Op.between]: [new Date(startDate), new Date(endDate)],
      };
    } else if (startDate) {
      where.GRNDate = {
        [Op.gte]: new Date(startDate),
      };
    } else if (endDate) {
      where.GRNDate = {
        [Op.lte]: new Date(endDate),
      };
    }

    // Fetch GRNs with pagination and related information
    const { count, rows: grns } = await GRN.findAndCountAll({
      where,
      order: [["GRNDate", "DESC"]],
      limit: parseInt(limit),
      offset: parseInt(offset),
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
          attributes: ["EmployeesId", "Name", "Email"],
        },
      ],
    });

    const totalPages = Math.ceil(count / limit);

    res.status(200).json({
      success: true,
      message: "GRNs retrieved successfully",
      data: grns,
      pagination: {
        currentPage: parseInt(page),
        totalPages,
        totalItems: count,
        itemsPerPage: parseInt(limit),
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
      filters: {
        supplierId,
        purchaseOrderNo,
        itemId,
        status,
        startDate,
        endDate,
      },
    });
  } catch (error) {
    console.error("Error fetching GRNs:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve GRNs",
      error: error.message,
    });
  }
};

module.exports = getAllGRNs;