"use strict";
module.exports = (sequelize, DataTypes) => {
  const Process = sequelize.define(
    "Process",
    {
      ProcessId: {                      // ✅ better than OpNo
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      OpNo: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true,                   // keep OpNo unique
      },
      Name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      Department: {
        type: DataTypes.ENUM(
          "CNC Milling",
          "Convetional",
          "Press Shop",
          "Molding",
          "CNC Turning"
        ),
        allowNull: false,
      },
    },
    {
      tableName: "Process",
      timestamps: false,
    }
  );

  Process.associate = (models) => {
    Process.belongsToMany(models.Products, {
      through: models.ProductProcess,   // use model, not string
      as: "products",
      foreignKey: "ProcessId",          // match join table column
      otherKey: "ProductId",            // match join table column
    });
  };

  return Process;
};
