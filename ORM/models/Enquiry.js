"use strict";

module.exports = (sequelize, DataTypes) => {
  const enquiries = sequelize.define(
    "Enquiries",
    {
      EnquiryNumber: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        validate: {
          notEmpty: true,
        },
      },
      Date: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      CustomerId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      ProductDescription: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      EnquiryReference: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      ReviewId: {
        type: DataTypes.ENUM("Pass", "Fail"),
        allowNull: false,
      },
      HasWorkOrder: {
        type: DataTypes.BOOLEAN,  
        allowNull: false,
        defaultValue: false  
      },
      QuatationReference: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      Remarks: {
        type: DataTypes.TEXT,
        allowNull: true,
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
      tableName: "Enquiries",
      timestamps: true,
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
    }
  );

  // Define associations
  enquiries.associate = function (models) {
    enquiries.belongsTo(models.Employees, {
      foreignKey: "CreatedBy",
      as: "Creator",
    });
    enquiries.belongsTo(models.Employees, {
      foreignKey: "UpdatedBy",
      as: "Updater",
    });
    enquiries.belongsTo(models.Customers, {
      foreignKey: "CustomerId",
      as: "Customer",
    });
  };

  return enquiries;
};
