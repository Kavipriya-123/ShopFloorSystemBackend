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
    enquiries.belongsTo(models.Employees, { foreignKey: "CreatedBy" });
    enquiries.belongsTo(models.Employees, { foreignKey: "UpdatedBy" });
    enquiries.belongsTo(models.Customers, { foreignKey: "CustomerId" });
  };

  return enquiries;
};
