module.exports = (sequelize, DataTypes) => {
  const AssemblyPart = sequelize.define(
    "AssemblyParts",
    {
      PartId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
      },
      BOMId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      PartNo: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      Description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      Qty: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      UOM: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      Type: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      ProductCode: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      CATCode: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      Remarks: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      tableName: "AssemblyParts",
      timestamps: false,
    }
  );
  AssemblyPart.associate = function (models) {
    AssemblyPart.belongsTo(models.AssemblyBOMs, {
      foreignKey: "BOMId",
      as: "AssemblyBOM",
    });
  };
  return AssemblyPart;
};
