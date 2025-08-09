"use strict";

module.exports = (sequelize, DataTypes) => {
  const MBOM = sequelize.define(
    "MBOMs",
    {
      MBOMId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
      },
      AssemblyBOMId: {
        type: DataTypes.INTEGER,
        allowNull: false, // Link to AssemblyBOM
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
      tableName: "MBOMs",
      timestamps: true,
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
    }
  );

  MBOM.associate = function (models) {
    // Link to AssemblyBOM
    MBOM.belongsTo(models.AssemblyBOMs, {
      foreignKey: "AssemblyBOMId",
      as: "AssemblyBOM",
    });

    // Existing references
    MBOM.belongsTo(models.Products, {
      foreignKey: "ProductId",
      as: "Product",
    });
    MBOM.belongsTo(models.Customers, {
      foreignKey: "CustomerId",
      as: "Customer",
    });
    MBOM.belongsTo(models.Employees, {
      foreignKey: "PreparedBy",
      as: "Creator",
    });
    MBOM.belongsTo(models.Employees, {
      foreignKey: "CheckedBy",
      as: "Checker",
    });
    MBOM.belongsTo(models.Employees, {
      foreignKey: "ApprovedBy",
      as: "Approver",
    });

    // MBOM → MBOMParts
    MBOM.hasMany(models.MBOMParts, {
      foreignKey: "MBOMId",
      as: "Parts",
    });
  };

  return MBOM;
};
