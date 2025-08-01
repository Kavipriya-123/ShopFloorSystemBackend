"use strict";

module.exports = (sequelize, DataTypes) => {
  const roles = sequelize.define(
    "Roles",
    {
      RolesId: {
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
    },
    {
      tableName: "Roles",
      timestamps: true,
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
    }
  );

  // Define associations
  roles.associate = function (models) {
    roles.hasMany(models.Employees, { foreignKey: "RolesId" });
    roles.hasMany(models.Privileges, { foreignKey: "RolesId" });
  };

  return roles;
};
