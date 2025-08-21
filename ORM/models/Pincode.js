"use strict";

module.exports = (sequelize, DataTypes) => {
  const Pincodes = sequelize.define(
    "Pincodes",
    {
      Id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
      },
      Pincode: {
        type: DataTypes.STRING(6),
        allowNull: false,
        unique: true,
        validate: {
          is: /^[1-9][0-9]{5}$/, // Validates 6-digit Indian pincode format
        }
      },
      Location: {
        type: DataTypes.STRING,
        allowNull: false,
      },
        State: {
            type: DataTypes.STRING,
            allowNull: false,
        },
    },
    {
      tableName: "Pincodes",
      timestamps: true,
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
      indexes: [
        {
          unique: true,
          fields: ['Pincode']
        },
        {
          fields: ['Location']
        }
      ]
    }
  );



  return Pincodes;
};