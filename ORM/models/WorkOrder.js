"use strict";
const { Op } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  const WorkOrder = sequelize.define(
    "WorkOrder",
    {
      WorkOrderNo: {
        type: DataTypes.STRING,
        allowNull: true,
        primaryKey: true,
      },
      ProductName: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      ProductCode: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      CustomerName: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      Level: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      TotalQuantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: { min: 1 },
      },
      RemainingQuantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      FinishedQuantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        validate: { min: 0 },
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
      Status: {
        type: DataTypes.ENUM("Active", "Inactive", "Completed"),
        allowNull: false,
        defaultValue: "Active",
      },
      Priority: {
        type: DataTypes.INTEGER,
        validate: { min: 1, max: 3 },
        allowNull: false,
        defaultValue: 2,
      },
      CreatedBy: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      UpdatedBy: {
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
          // Generate WorkOrderNo if not provided
          if (workOrder.WorkOrderNo) return;

          const now = new Date();
          const year = now.getFullYear();
          const month = (now.getMonth() + 1).toString().padStart(2, "0");
          const monthYear = `${year}${month}`;
          const prefix = `WO${monthYear}`;

          // Use sequence table if available
          const sequenceTableExists =
            await sequelize.getQueryInterface().tableExists("WorkOrderSequences");
          if (sequenceTableExists) {
            const [sequence] = await sequelize.models.WorkOrderSequence.findOrCreate(
              {
                where: { MonthYear: monthYear },
                defaults: { CurrentValue: 0 },
              }
            );
            sequence.CurrentValue += 1;
            await sequence.save();
            workOrder.WorkOrderNo = `${prefix}${sequence.CurrentValue.toString().padStart(3, "0")}`;
          } else {
            // Fallback: get last WO number
            const lastWO = await WorkOrder.findOne({
              where: { WorkOrderNo: { [Op.like]: `${prefix}%` } },
              order: [["WorkOrderNo", "DESC"]],
              raw: true,
            });
            let sequence = 1;
            if (lastWO) {
              const lastSeq = parseInt(lastWO.WorkOrderNo.replace(prefix, ""));
              if (!isNaN(lastSeq)) sequence = lastSeq + 1;
            }
            workOrder.WorkOrderNo = `${prefix}${sequence.toString().padStart(3, "0")}`;
          }
        },
        beforeUpdate: (workOrder) => {
          // Auto-update RemainingQuantity
          if (workOrder.changed("TotalQuantity") || workOrder.changed("FinishedQuantity")) {
            workOrder.RemainingQuantity =
              workOrder.TotalQuantity - workOrder.FinishedQuantity;
            if (workOrder.RemainingQuantity === 0) {
              workOrder.Status = "Completed";
            }
          }
        },
      },
    }
  );

  // Associations
  WorkOrder.associate = function (models) {
    WorkOrder.belongsTo(models.Employees, { foreignKey: "CreatedBy", as: "CreatedByEmployee" ,constraints: false});
    WorkOrder.belongsTo(models.Employees, { foreignKey: "UpdatedBy", as: "UpdatedByEmployee" ,constraints: false});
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

  return WorkOrder;
};
