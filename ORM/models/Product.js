const { INTEGER } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  const Product = sequelize.define(
    "Products",
    {
      ProductId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
      },
      Name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      Code: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      Model: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      RevNo: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: "Products",
      timestamps: false,
    }
  );
  return Product;
};
