"use strict";
const { Op } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  const WorkOrderItem = sequelize.define(
    "WorkOrderItem",
    {
      ItemId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      WorkOrderId: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      Description: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: {
            msg: "Description cannot be empty"
          }
        }
      },
      QuotationId: {
        type: DataTypes.STRING, // ✓ Fixed: Changed from INTEGER to STRING to match Quotations.QId
        allowNull: true,
      },
      Quantity: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        validate: {
          min: {
            args: [0.01],
            msg: "Quantity must be greater than 0"
          }
        }
      },
      Rate: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: false,
        validate: {
          min: {
            args: [0],
            msg: "Rate cannot be negative"
          }
        }
      },
      Amount: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: false,
        validate: {
          min: {
            args: [0],
            msg: "Amount cannot be negative"
          }
        }
      },
      CreatedBy: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: "WorkOrderItems",
      timestamps: true,
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
    }
  );

  // Associations
  WorkOrderItem.associate = function (models) {
    console.log('Available models for WorkOrderItem:', Object.keys(models));
    
    if (models.WorkOrders) {
      WorkOrderItem.belongsTo(models.WorkOrders, { 
        foreignKey: "WorkOrderId", 
        as: "WorkOrder",
        targetKey: "WorkOrderNo"
      });
      console.log('✓ WorkOrders association created');
    } else {
      console.log('✗ WorkOrders model not found');
    }
    
    if (models.Quotations) {
      WorkOrderItem.belongsTo(models.Quotations, { 
        foreignKey: "QuotationId", 
        targetKey: "QId",
        as: "Quotation" 
      });
      console.log('✓ Quotations association created');
    } else {
      console.log('✗ Quotations model not found');
    }
    
    if (models.Employees) {
      WorkOrderItem.belongsTo(models.Employees, { 
        foreignKey: "CreatedBy", 
        as: "CreatedByEmployee"
      });
      console.log('✓ Employees association created');
    } else {
      console.log('✗ Employees model not found');
    }
  };

  return WorkOrderItem;
};