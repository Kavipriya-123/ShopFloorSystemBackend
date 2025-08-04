"use strict";

module.exports = (sequelize, DataTypes) => {
  const privileges = sequelize.define(
    "Privileges",
    {
      PrivilegesId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        validate: {
          notEmpty: true,
        },
      },
      RolesId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      ModulesId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      CanCreate: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      CanRead: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      CanUpdate: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      CanDelete: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      CanActivate: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
      CanTerminate: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
    },
    {
      tableName: "Privileges",
      timestamps: true,
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
    }
  );

  // Define associations
  privileges.associate = function (models) {
    privileges.belongsTo(models.Roles, { foreignKey: "RolesId" });
    privileges.belongsTo(models.Modules, { foreignKey: "ModulesId" });
  };

  return privileges;
};
