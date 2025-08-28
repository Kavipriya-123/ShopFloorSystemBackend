"use strict";

module.exports = (sequelize, DataTypes) => {
  const quotations = sequelize.define(
    "Quotations",
    {
      QId: {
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
      EnquiryId: {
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
      ShippingAddress: {
        type: DataTypes.TEXT,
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
