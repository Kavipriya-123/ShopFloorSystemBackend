"use strict";
module.exports = (sequelize, DataTypes) => {
  const items = sequelize.define(
    "Items",
    {
      ItemId: {
        type: DataTypes.STRING,
        allowNull: false,
        primaryKey: true,
      },
      ItemDescription: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      Code: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      Units: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      Stock: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      Type: {
        type: DataTypes.ENUM("RM", "CON", "Service"), // Raw material or Consumables
        allowNull: false,
      },
      Location: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      UnitRate: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      Amount: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      QuotationQty: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      PurchaseOrderFromCustomerQty: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      PurchaseOrderToSuplierQty: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      InternalWorkOrderQty: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      ExternalWorkOrderQty: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },

      // Foreign Keys
      DepartmentId: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      QuotationId: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      POFromCustomerId: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      POToSuplierId: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      // WOFromCustomerId: {
      //   type: DataTypes.STRING,
      //   allowNull: true,
      // },
      // WOToProductionId: {
      //   type: DataTypes.STRING,
      //   allowNull: true,
      // },
      // WOToSubContractorId: {
      //   type: DataTypes.STRING,
      //   allowNull: true,
      // },

      TaxId: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
    },
    { tableName: "Items", timestamps: false }
  );

  items.associate = function (models) {
    items.belongsTo(models.Tax, {
      foreignKey: "TaxId",
      as: "Tax",
    });
    items.belongsTo(models.Departments, {
      foreignKey: "DepartmentId",
      as: "Department",
    });
    items.belongsTo(models.Quotations, {
      foreignKey: "QuotationId",
      as: "Quotation",
    });
    items.belongsTo(models.PurchaseOrderFromCustomer, {
      foreignKey: "POFromCustomerId",
      as: "Purchase Order From Customer",
    });
    items.belongsTo(models.PurchaseOrderToSuplier, {
      foreignKey: "POToSuplierId",
      as: "Purchase Order To Supplier",
    });
  };
  return items;
};
