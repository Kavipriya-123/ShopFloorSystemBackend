"use strict";

// Helper function to generate the Purchase Order number
const generatePurchaseOrderNo = async (sequelize) => {
  const PurchaseOrders = sequelize.models.PurchaseOrders;
  const { Op } = require('sequelize');

  // 1. Determine the fiscal year (e.g., April 1st to March 31st)
  const today = new Date();
  const currentMonth = today.getMonth(); // 0-indexed (Jan=0, Apr=3)
  
  let fiscalYearStart, fiscalYearEnd;
  if (currentMonth >= 3) { // April or later
    fiscalYearStart = today.getFullYear();
    fiscalYearEnd = fiscalYearStart + 1;
  } else { // Jan, Feb, March
    fiscalYearEnd = today.getFullYear();
    fiscalYearStart = fiscalYearEnd - 1;
  }

  const yearPrefix = `PO${String(fiscalYearStart).slice(-2)}${String(fiscalYearEnd).slice(-2)}`;

  // 2. Find the latest PO number for the current fiscal year
  const latestPO = await PurchaseOrders.findOne({
    where: {
      PurchaseOrderNo: {
        [Op.startsWith]: yearPrefix,
      },
    },
    order: [
      ['PurchaseOrderNo', 'DESC']
    ],
    attributes: ['PurchaseOrderNo'],
    raw: true,
  });

  // 3. Determine the next sequence number
  let nextSequence = 1;
  if (latestPO) {
    const lastSequence = parseInt(latestPO.PurchaseOrderNo.slice(-3), 10);
    nextSequence = lastSequence + 1;
  }

  // 4. Format the final PO number
  const sequenceString = String(nextSequence).padStart(3, '0');
  
  return `${yearPrefix}${sequenceString}`; // e.g., PO2526001
};


module.exports = (sequelize, DataTypes) => {
  const PurchaseOrders = sequelize.define(
    "PurchaseOrders",
    {
      PurchaseOrderNo: {
        type: DataTypes.STRING,
        primaryKey: true,
      },
      EnquiryId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Enquiries',
          key: 'EnquiryNumber'
        }
      },
      PrfNo: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'PurchaseRequests',
          key: 'PrfId'
        }
      },
      WorkOrderNo: {
        type: DataTypes.STRING,
        allowNull: true,
        references: {
          model: 'WorkOrders',
          key: 'WorkOrderNo'
        }
      },
      DeliveredDate: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      SupplierId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Suppliers',
          key: 'SupplierId'
        }
      },
      CreatedBy: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Employees',
          key: 'EmployeesId'
        }
      },
      UpdatedBy: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Employees',
          key: 'EmployeesId'
        }
      },
      Status: {
        type: DataTypes.ENUM('Pending', 'Approved', 'Rejected'),
        allowNull: false,
        defaultValue: 'Pending'
      },
      Remarks: {
        type: DataTypes.TEXT,
        allowNull: true
      }
    },
    {
      tableName: "PurchaseOrders",
      timestamps: true,
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
      hooks: {
        beforeCreate: async (purchaseOrder, options) => {
          purchaseOrder.PurchaseOrderNo = await generatePurchaseOrderNo(sequelize);
        }
      }
    }
  );

  PurchaseOrders.associate = function (models) {
    // Using 'this' is a common convention in associate methods
    this.belongsTo(models.Enquiries, {
      foreignKey: "EnquiryId",
      targetKey: "EnquiryNumber",
      as: "Enquiry",
    });
    this.belongsTo(models.PurchaseRequests, {
      foreignKey: "PrfNo",
      as: "PurchaseRequest",
    });
    this.belongsTo(models.WorkOrders, {
      foreignKey: "WorkOrderNo",
      as: "WorkOrder",
    });
    this.belongsTo(models.Suppliers, {
      foreignKey: "SupplierId",
      as: "Supplier",
    });
    this.belongsTo(models.Employees, {
      foreignKey: "CreatedBy",
      as: "Creator",
    });
    this.belongsTo(models.Employees, {
      foreignKey: "UpdatedBy",
      as: "Updater",
    });
  };

  return PurchaseOrders;
};