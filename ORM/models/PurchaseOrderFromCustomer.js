"use strict";

module.exports = (sequelize, DataTypes) => {
  const po = sequelize.define(
    "PurchaseOrderFromCustomer",
    {
      PoId: {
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
      EmailRecipient: {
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
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      TaxAmount: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      OrderConfirmation: {
        type: DataTypes.ENUM("Pending", "Confirmed","Rejected"),
        allowNull: false,
      },
      DealStatus: {
        type: DataTypes.ENUM("Pending", "Confirmed"),
        allowNull: false,
      },
      DealOwner: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      CreatedBy: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: "PurchaseOrderFromCustomer",
      timestamps: true,
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
    }
  );
  po.associate = function (models) {
    po.belongsTo(models.Customers, {
      foreignKey: "CustomerId",
      as: "Customer",
    });
    po.belongsTo(models.Suppliers, {
      foreignKey: "SupplierId",
      as: "Supplier",
    });
    po.belongsTo(models.Quotations, {
      foreignKey: "QuotationId",
      as: "Quotation",
    });
    po.belongsTo(models.Employees, {
      foreignKey: "DealOwner",
      as: "DealOwnerEmployee",
    });
    po.belongsTo(models.Employees, {
      foreignKey: "CreatedBy",
      as: "Creator",
    });
  };
  return po;
};
