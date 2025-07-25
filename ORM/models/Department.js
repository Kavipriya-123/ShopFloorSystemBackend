module.exports = (sequelize, DataTypes) => {
  const department = sequelize.define(
    "Department",
    {
      DepartmentId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      DepartmentName: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      HOD: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      CreatedBy: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      CreatedAt: {
        type: DataTypes.DATE,
        defaultValue: sequelize.NOW,
      },
    },
    {
      tableName: "Department",
      timestamps: false,
    }
  );
};
