"use strict";
module.exports = (sequelize, DataTypes) => {
  const tax = sequelize.define(
    "Tax",
    {
      TaxId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        validate: {
          notEmpty: true,
        },
        Cgst: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        Sgst: {
          type: DataTypes.STRING,
          allowNull: false,
        },
      },
    },
    {
      tableName: "Tax",
      timestamps: false,
    }
  );
  return tax;
};
