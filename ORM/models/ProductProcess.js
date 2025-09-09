"use strict";

module.exports = (sequelize, DataTypes) => {
  const ProductProcess = sequelize.define(
    "ProductProcess",
    {
      ProductProcessId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      ProductId: {
        type: DataTypes.INTEGER,
        references: { model: "Products", key: "ProductId" },
      },
      ProcessId: {
        type: DataTypes.INTEGER,
        references: { model: "Process", key: "ProcessId" },
      },
      StepOrder: DataTypes.INTEGER,
      Status: {
        type: DataTypes.ENUM("Pending", "In Progress", "Completed"),
        defaultValue: "Pending",
      },
      StartedAt: DataTypes.DATE,
      EndedAt: DataTypes.DATE,
    },
    {
      tableName: "ProductProcesses",
      timestamps: false,
    }
  );

  return ProductProcess;
};
