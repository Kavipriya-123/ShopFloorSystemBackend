"use strict";

module.exports = (sequelize, DataTypes) => {
  const suppliers = sequelize.define(
    "Suppliers",
    {
      SupplierId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        validate: {
          notEmpty: true,
        },
      },
      SupplierName: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
          notEmpty: true,
        },
      },
      SupplierLocation: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      ContactNumber: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      Email: {
        type: DataTypes.STRING(100),
        allowNull: true,
        validate: {
          isEmail: true,
        },
      },
      SupplierCompanyName: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      CreatedBy: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Employees',
          key: 'EmployeesId'
        }
      },
      UpdatedBy: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Employees',
          key: 'EmployeesId'
        }
      },
    },
    {
      tableName: "Suppliers",
      timestamps: true,
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
    }
  );

  // Define associations
  suppliers.associate = function (models) {
    suppliers.belongsTo(models.Employees, {
      foreignKey: "CreatedBy",
      as: "Creator",
    });
    suppliers.belongsTo(models.Employees, {
      foreignKey: "UpdatedBy",
      as: "Updater",
    });
  };

  return suppliers;
};