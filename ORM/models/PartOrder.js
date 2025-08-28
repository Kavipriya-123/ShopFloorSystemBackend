// models/PartOrder.js
module.exports = (sequelize, DataTypes) => {
  const PartOrder = sequelize.define("PartOrder", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    partName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    partCode: {
      type: DataTypes.STRING,
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM("Pending", "In Progress", "Completed", "Cancelled"),
      defaultValue: "Pending"
    },
    stage: {
      type: DataTypes.STRING, // ex: "Procurement", "Assembly", "Quality Check"
      allowNull: true
    }
  });

  PartOrder.associate = (models) => {
    PartOrder.belongsTo(models.WorkOrders, {
      foreignKey: "WorkOrderNo",
      as: "workOrder"
    });

    PartOrder.belongsTo(models.PurchaseOrders, {
      foreignKey: "PurchaseOrderNo",
      as: "purchaseOrder"
    });

    PartOrder.belongsTo(models.Quotations, {
      foreignKey: "QId",
      as: "quotation"
    });

    PartOrder.belongsTo(models.Employees, {
      foreignKey: "EmployeesId",
      as: "operator"
    });
  };

  return PartOrder;
};
