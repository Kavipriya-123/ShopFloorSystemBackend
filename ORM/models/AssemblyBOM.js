"use strict";

module.exports = (sequelize, DataTypes) => {
  const AssemblyBOM = sequelize.define(
    "AssemblyBOMs",
    {
      BOMId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
      },
      CustomerId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      ProductId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      DocNo: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      RevNo: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      RevDate: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      PreparedBy: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      CheckedBy: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      ApprovedBy: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: "AssemblyBOMs",
      timestamps: true,
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
    }
  );
  AssemblyBOM.associate = function (models) {
    AssemblyBOM.belongsTo(models.Products, {
      foreignKey: "ProductId",
      as: "Product",
    });
    AssemblyBOM.belongsTo(models.Customers, {
      foreignKey: "CustomerId",
      as: "Customer",
    });
    AssemblyBOM.belongsTo(models.Employees, {
      foreignKey: "PreparedBy",
      as: "Creator",
    });
    AssemblyBOM.belongsTo(models.Employees, {
      foreignKey: "CheckedBy",
      as: "Checker",
    });
    AssemblyBOM.belongsTo(models.Employees, {
      foreignKey: "ApprovedBy",
      as: "Approver",
    });
  };
  return AssemblyBOM;
};
