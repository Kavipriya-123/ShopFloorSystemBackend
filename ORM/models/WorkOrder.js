"use strict";
const { Op } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  const WorkOrders = sequelize.define(
    "WorkOrders",
    {
      WorkOrderNo: {
        type: DataTypes.STRING,
        allowNull: true,
        primaryKey: true,
      },
      ProductId: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      CustomerId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      Status:{
        type: DataTypes.ENUM("Active", "Inactive", "Completed"),
        allowNull: false,
        defaultValue: "Active",
      },
      Priority:{
        type: DataTypes.INTEGER,
        validate: { min: 1, max: 3 },
        allowNull: false,
        defaultValue: 2,
      },
      PurchaseOrderId:{
        type: DataTypes.STRING,
        allowNull: true,
      },
      PurchaseOrderFromCustomerId:{
        type: DataTypes.STRING,
        allowNull: true,
      },
      Hsn_SacCode:{
        type: DataTypes.STRING,
        allowNull: true,
      },
      CostCenterCode:{
        type: DataTypes.STRING,
        allowNull: true,
      },
      Currency:{
        type: DataTypes.STRING,
        allowNull: true,
      },
      SupplierId:{
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      QuotationId:{
        type: DataTypes.STRING, // ✓ Matches Quotations.QId type
        allowNull: true,
      },
      StartDate: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      EndDate: {
        type: DataTypes.DATE,
        allowNull: false,
        validate: {
          isAfterStartDate(value) {
            if (value < this.StartDate) {
              throw new Error("End date must be after start date");
            }
          },
        },
      },
      TypeOfWorkOrder: {
        type: DataTypes.ENUM("Manufacturing", "Service"),
        allowNull: false,
        defaultValue: "Manufacturing",
      },
      CreatedBy: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: "WorkOrders",
      timestamps: true,
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
      hooks: {
        beforeCreate: async (workOrder) => {
          if (workOrder.WorkOrderNo) return;

          const now = new Date();
          const year = now.getFullYear().toString().slice(-2); // e.g., "25"
          const nextYear = (now.getFullYear() + 1).toString().slice(-2); // e.g., "26"
          const month = (now.getMonth() + 1).toString().padStart(2, "0"); // e.g., "08"

          const prefix = `WO${year}${nextYear}${month}`;

          try {
            // Try using sequence table
            const [sequence] = await sequelize.models.WorkOrderSequence.findOrCreate({
              where: { MonthYear: `${year}${nextYear}${month}` },
              defaults: { CurrentValue: 0 },
            });
            sequence.CurrentValue += 1;
            await sequence.save();
            workOrder.WorkOrderNo = `${prefix}${sequence.CurrentValue.toString().padStart(3, "0")}`;
          } catch (error) {
            // Fallback: get last WO number
            const lastWO = await WorkOrders.findOne({
              where: { WorkOrderNo: { [Op.like]: `${prefix}%` } },
              order: [["WorkOrderNo", "DESC"]],
              raw: true,
            });
            let sequence = 1;
            if (lastWO) {
              const lastSeq = parseInt(lastWO.WorkOrderNo.replace(prefix, ""));
              if (!isNaN(lastSeq)) sequence = lastSeq + 1;
            }
            workOrder.WorkOrderNo = `${prefix}${sequence.toString().padStart(2, "0")}`;
          }
        },

        beforeUpdate: async (workOrder) => {
          // Ensure WorkOrderNo is not changed
          if (workOrder.changed("WorkOrderNo")) {
            throw new Error("WorkOrderNo cannot be changed once set");
          }
        },
      },
    }
  );

  // Associations
  WorkOrders.associate = function (models) {
    console.log('Available models:', Object.keys(models));

    WorkOrders.hasMany(models.WorkOrderItem, {
      foreignKey: 'WorkOrderId',  // The key in the WorkOrderItem table
      sourceKey: 'WorkOrderNo',   // The key in this (WorkOrders) table
      as: 'items',
      onDelete: 'CASCADE'        
    });
    
    if (models.Employees) {
      WorkOrders.belongsTo(models.Employees, { foreignKey: "CreatedBy", as: "CreatedByEmployee"});
      console.log('✓ Employees association created');
    } else {
      console.log('✗ Employees model not found');
    }
    
    if (models.Products) {
      WorkOrders.belongsTo(models.Products, { foreignKey: "ProductId", as: "Product" });
      console.log('✓ Products association created');
    } else {
      console.log('✗ Products model not found');
    }
    
    if (models.Customers) {
      WorkOrders.belongsTo(models.Customers, { foreignKey: "CustomerId", as: "Customer" });
      console.log('✓ Customers association created');
    } else {
      console.log('✗ Customers model not found');
    }
    
    if (models.PurchaseOrders) {
      WorkOrders.belongsTo(models.PurchaseOrders, { foreignKey: "PurchaseOrderId", as: "PurchaseOrder" });
      console.log('✓ PurchaseOrders association created');
    } else {
      console.log('✗ PurchaseOrders model not found');
    }

    if (models.PurchaseOrderFromCustomer) {
      WorkOrders.belongsTo(models.PurchaseOrderFromCustomer, { foreignKey: "PurchaseOrderFromCustomerId", as: "PurchaseOrderFromCustomer" });
      console.log('✓ PurchaseOrderFromCustomer association created');
    } else {
      console.log('✗ PurchaseOrderFromCustomer model not found');
    }
    
    // ✓ The issue: Your Quotations model returns 'quotations' (lowercase)
    // So we need to check for the actual registered name
    if (models.quotations) {
      WorkOrders.belongsTo(models.quotations, { 
        foreignKey: "QuotationId", 
        targetKey: "QId", // ✓ Explicitly specify target key
        as: "Quotation" 
      });
      console.log('✓ Quotations association created');
    } else if (models.Quotations) {
      WorkOrders.belongsTo(models.Quotations, { 
        foreignKey: "QuotationId", 
        targetKey: "QId",
        as: "Quotation" 
      });
      console.log('✓ Quotations association created');
    } else {
      console.log('✗ Quotations model not found');
    }
    
    if (models.Suppliers) {
      WorkOrders.belongsTo(models.Suppliers, { foreignKey: "SupplierId", as: "Supplier" });
      console.log('✓ Suppliers association created');
    } else {
      console.log('✗ Suppliers model not found');
    }
    
    console.log('WorkOrder associations setup complete');
  };

  // Sequence table for tracking numbers
  if (!sequelize.models.WorkOrderSequence) {
    sequelize.define(
      "WorkOrderSequence",
      {
        MonthYear: {
          type: DataTypes.STRING,
          primaryKey: true,
        },
        CurrentValue: {
          type: DataTypes.INTEGER,
          defaultValue: 0,
        },
      },
      {
        tableName: "WorkOrderSequences",
        timestamps: true,
      }
    );
  }

  return WorkOrders;
};