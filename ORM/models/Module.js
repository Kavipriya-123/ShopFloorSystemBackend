"use strict";

module.exports = (sequelize, DataTypes) => {
  const modules = sequelize.define(
    "Modules",
    {
      ModulesId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        validate: {
          notEmpty: true,
        },
      },
      Name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      Description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      IsActive: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
      CreatedAt: {
        type: DataTypes.DATE,
        defaultValue: sequelize.NOW,
      },
    },
    {
      tableName: "Modules",
      timestamps: false,
    }
  );

  // Define associations
  modules.associate = function (models) {
    modules.hasMany(models.Privileges, { foreignKey: "ModulesId" });
  };

  return modules;
};
