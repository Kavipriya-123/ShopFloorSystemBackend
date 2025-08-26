"use strict";

module.exports = (sequelize, DataTypes) => {
  const Customers = sequelize.define(
    "Customers",
    {
      CustomerId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
      },
      CustomerName: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      CustomerLocation: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      CustomerWindow: {
        type: DataTypes.STRING,
        allowNull: true, 
      },
      ContactNumber: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      Pincode:{
        type:DataTypes.STRING,
        allowNull:false,

      },
      State:{
        type: DataTypes.STRING,
        allowNull: false,

      },
      BillingAddress: {
        type: DataTypes.TEXT,
        allowNull: false,

      },
      ShippingAddress: {
        type: DataTypes.TEXT, 
        allowNull: false,
      },
      GSTNumber: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      SGST: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },
      CGST: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },
      Email: {
        type: DataTypes.STRING,
        allowNull: true,
        validate: {
          isEmail: true,
        },
      },
      Remarks: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      tableName: "Customers",
      timestamps: true,
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
    }
  );

  return Customers;
};
