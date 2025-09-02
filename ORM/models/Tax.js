"use-strict";

module.exports = (sequelize, DataTypes) => {
  const Tax = sequelize.define(
    "Tax",
    {
      Id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        validate: {
          notEmpty: true,
        },
      },
      SGST: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      CGST: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      tableName: "Tax",
      timestamps: false,
    }
  );

  return Tax;
};
