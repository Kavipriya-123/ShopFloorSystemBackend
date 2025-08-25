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
      POId: {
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
      TaxId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      // CGST: {
      //   type: DataTypes.STRING,
      //   allowNull: false,
      // },
      // SGST: {
      //   type: DataTypes.STRING,
      //   allowNull: false,
      // },
      PriceBeforeTax: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    { tableName: "Items", timestamps: false }
  );

  items.associate = function (models) {
    items.belongsTo(models.Tax, {
      foreignKey: "TaxId",
      as: "Tax",
    });
    items.belongsTo(models.Quotations, {
      foreignKey: "QuotationId",
      as: "Quotation",
    });
    items.belongsTo(models.PurchaseOrderFromCustomer, {
      foreignKey: "POId",
      as: "Purchase Order",
    });
  };
  return items;
};
