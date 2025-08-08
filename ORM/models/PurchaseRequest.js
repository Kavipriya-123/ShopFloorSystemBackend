"use strict";

module.exports = (sequelize, DataTypes) => {
  const purchaseRequests = sequelize.define(
    "PurchaseRequests",
    {
      PrfId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        validate: {
          notEmpty: true,
        },
      },
      PartCode: {
        type: DataTypes.STRING(50),
        allowNull: false,
        validate: {
          notEmpty: true,
        },
      },
      PartDescription: {
        type: DataTypes.STRING(255),
        allowNull: false,
        validate: {
          notEmpty: true,
        },
      },
      Quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          min: 1
        },
      },
      RequestedBy: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Employees',
          key: 'EmployeesId'
        }
      },
      RequiredDate: {
        type: DataTypes.DATE,
        allowNull: false,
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
      Status: {
        type: DataTypes.ENUM('Pending', 'Approved', 'Rejected'),
        allowNull: false,
        defaultValue: 'Pending'
      },
    },
    {
      tableName: "PurchaseRequests",
      timestamps: true,
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
    }
  );

  // Define associations
  purchaseRequests.associate = function (models) {
    purchaseRequests.belongsTo(models.Employees, {
      foreignKey: "RequestedBy",
      as: "Requester",
    });
    purchaseRequests.belongsTo(models.Employees, {
      foreignKey: "CreatedBy",
      as: "Creator",
    });
    purchaseRequests.belongsTo(models.Employees, {
      foreignKey: "UpdatedBy",
      as: "Updater",
    });
  };

  return purchaseRequests;
};