"use strict";

module.exports = (sequelize, DataTypes) => {
  const poToSuplier = sequelize.define(
    "PurchaseOrderToSuplier",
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
      tableName: "PurchaseOrderToSuplier",
      timestamps: true,
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
    }
  );
  poToSuplier.associate = function (models) {
    poToSuplier.belongsTo(models.Customers, {
      foreignKey: "CustomerId",
      as: "Customer",
    });
    poToSuplier.belongsTo(models.Suppliers, {
      foreignKey: "SupplierId",
      as: "Supplier",
    });
    poToSuplier.belongsTo(models.Employees, {
      foreignKey: "DealOwner",
      as: "DealOwnerEmployee",
    });
    poToSuplier.belongsTo(models.Employees, {
      foreignKey: "CreatedBy",
      as: "Creator",
    });
  };
  return poToSuplier;
};
