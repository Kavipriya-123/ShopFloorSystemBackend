"use strict";

module.exports = (sequelize, DataTypes) => {
  const WorkOrderFromCustomer = sequelize.define(
    "WorkOrderFromCustomer",
    {
      WorkOrderId: {
        type: DataTypes.STRING,
        allowNull: false,
        primaryKey: true,
        validate: {
          notEmpty: true,
        },
      },
      CustomerId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      SupplierId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      QuotationId: {
        type: DataTypes.STRING, 
        allowNull: false,
      },
      Comments: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      Attachments: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      EmailRecipients: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      Signature: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      TermsAndConditions: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      GrandTotal: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      TaxAmount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      DealOwner: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      CreatedBy: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      Priority: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      Status: {
        type: DataTypes.ENUM("Active", "Inactive", "Completed"),
        allowNull: false,
        defaultValue: "Active",
      },
      StartDate: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      EndDate: {
        type: DataTypes.DATE,
        allowNull: true,
      },
    },
    {
      tableName: "WorkOrderFromCustomers",
      timestamps: true,
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
    }
  );

  WorkOrderFromCustomer.associate = (models) => {
    WorkOrderFromCustomer.belongsTo(models.Customers, {
      foreignKey: "CustomerId",
      as: "Customer",
    });
    WorkOrderFromCustomer.belongsTo(models.Suppliers, {
      foreignKey: "SupplierId",
      as: "Supplier",
    });
    WorkOrderFromCustomer.belongsTo(models.Quotations, {
      foreignKey: "QuotationId",
      as: "Quotation",
    });
  };

  return WorkOrderFromCustomer;
};
