"use strict";

module.exports = (sequelize, DataTypes) => {
  const MBOMPart = sequelize.define(
    "MBOMParts",
    {
      PartId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
      },
      MBOMId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      SlNo: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      DrawingPartNo: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      Description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      QtyAsly: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      UOM: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      MatSpecic: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      MaterialSizeMM: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      RawMat: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      FinishMat: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      CATCode: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      WeightInKg: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },
      Remarks: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      tableName: "MBOMParts",
      timestamps: false,
    }
  );

  MBOMPart.associate = function (models) {
    MBOMPart.belongsTo(models.MBOMs, {
      foreignKey: "MBOMId",
      as: "MBOM",
    });
  };

  return MBOMPart;
};
