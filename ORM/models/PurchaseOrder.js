"use strict";

module.exports = (sequelize, DataTypes) => {
  const purchaseOrders = sequelize.define(
    "PurchaseOrders",
    {
      PurchaseOrderNo: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        validate: {
          notEmpty: true,
        },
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
    }
  );

  // Define associations
  purchaseOrders.associate = function (models) {
    purchaseOrders.belongsTo(models.Enquiries, {
      foreignKey: "EnquiryId",
      targetKey: "EnquiryNumber", // Add this line if EnquiryNumber is not the PK
      as: "Enquiry",
    });
    purchaseOrders.belongsTo(models.PurchaseRequests, {
      foreignKey: "PrfNo",
      as: "PurchaseRequest",
    });
    purchaseOrders.belongsTo(models.WorkOrders, {
      foreignKey: "WorkOrderNo",
      as: "WorkOrder",
    });
    purchaseOrders.belongsTo(models.Suppliers, {
      foreignKey: "SupplierId",
      as: "Supplier",
    });
    purchaseOrders.belongsTo(models.Employees, {
      foreignKey: "CreatedBy",
      as: "Creator",
    });
    purchaseOrders.belongsTo(models.Employees, {
      foreignKey: "UpdatedBy",
      as: "Updater",
    });
  };

  return purchaseOrders;
};