"use strict";

module.exports = (sequelize, DataTypes) => {
  const employees = sequelize.define(
    "Employees",
    {
      EmployeesId: {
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
      Email: {
        type: DataTypes.STRING,
        allowNull: true,
        unique: true,
      },
      DepartmentsId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      RolesId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      Status: {
        type: DataTypes.ENUM("active", "inactive"),
        allowNull: false,
        defaultValue: "active",
      },
      Password: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      CreatedAt: {
        type: DataTypes.DATE,
        defaultValue: sequelize.NOW,
      },
    },
    {
      tableName: "Employees",
      timestamps: false,
    }
  );

  // Define associations
  employees.associate = function (models) {
    employees.belongsTo(models.Roles, { foreignKey: "RolesId" });
    employees.belongsTo(models.Departments, { foreignKey: "DepartmentsId" });
    employees.hasOne(models.Departments, {
      foreignKey: "HOD_EmployeesId",
      as: "LeadsDepartment",
    });
  };

  return employees;
};
