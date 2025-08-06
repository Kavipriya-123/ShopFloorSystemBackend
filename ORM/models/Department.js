"use strict";

module.exports = (sequelize, DataTypes) => {
  const departments = sequelize.define(
    "Departments",
    {
      DepartmentsId: {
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
      HOD_EmployeesId: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
    },
    {
      tableName: "Department",
      timestamps: true,
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
    }
  );

  // Define associations
  departments.associate = function (models) {
    departments.hasMany(models.Employees, { foreignKey: "DepartmentsId" });
    departments.belongsTo(models.Employees, {
      foreignKey: "HOD_EmployeesId",
      as: "HOD",
      constraints: false
    });
  };

  return departments;
};
