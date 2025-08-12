"use strict";

module.exports = (sequelize, DataTypes) => {
  const quotations = sequelize.define(
    "Quotations",
    {
      QId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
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
      EnquiryId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      TotalAmount: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      OrderConfirmation: {
        type: DataTypes.ENUM("Pending", "Confirmed"),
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
      tableName: "Quotations",
      timestamps: true,
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
    }
  );
  quotations.associate = function (models) {
    quotations.belongsTo(models.Customers, {
      foreignKey: "CustomerId",
      as: "Customer",
    });
    quotations.belongsTo(models.Suppliers, {
      foreignKey: "SupplierId",
      as: "Supplier",
    });
    quotations.belongsTo(models.Enquiries, {
      foreignKey: "EnquiryId",
      as: "Enquiry",
    });
    quotations.belongsTo(models.Employees, {
      foreignKey: "DealOwner",
      as: "DealOwnerEmployee",
    });
    quotations.belongsTo(models.Employees, {
      foreignKey: "CreatedBy",
      as: "Creator",
    });
  };
  return quotations;
};
