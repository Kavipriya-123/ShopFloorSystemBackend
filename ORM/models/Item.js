"use strict";

module.exports = (sequelize, DataTypes) => {
  const items = sequelize.define(
    "Items",
    {
      ItemId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        validate: {
          notEmpty: true,
        },
      },
      QuotationId: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      PurchaseOrderId: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      ItemName: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      ItemDescription: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      Code: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      Quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      Units: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      Price: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      // Tax: {
      //   type: DataTypes.STRING,
      //   allowNull: false,
      // },
      CGST: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      SGST: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      PriceBeforeTax: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    { tableName: "Items", timestamps: false }
  );

  items.associate = function (models) {
    items.belongsTo(models.Quotations, {
      foreignKey: "QuotationId",
      as: "Quotation",
    });
  };
  items.associate = function (models) {
    items.belongsTo(models.PurchaseOrderFromCustomer, {
      foreignKey: "PurchaseOrder",
      as: "PO",
    });
  };
  return items;
};
