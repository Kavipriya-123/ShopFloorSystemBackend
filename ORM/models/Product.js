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
        type: DataTypes.STRING,
        allowNull: false,
      },
      Model: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      RevNo: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      tableName: "Products",
      timestamps: false,
    }
  );

  Product.associate = (models) => {
    Product.belongsToMany(models.Process, {
      through: models.ProductProcess,   // use model, not string
      as: "processes",
      foreignKey: "ProductId",          // match column name
      otherKey: "ProcessId",            // match column name in join table
    });
  };
  

  return Product;
};
