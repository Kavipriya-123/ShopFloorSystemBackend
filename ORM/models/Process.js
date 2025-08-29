"use-strict";
module.exports = (sequelize, DataTypes) => {
  const process = sequelize.define(
    "Process",
    {
      OpNo: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        validate: {
          notEmpty: true,
        },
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

  return process;
};
