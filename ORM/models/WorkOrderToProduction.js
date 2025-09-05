"use strict";

module.exports = (sequelize, DataTypes) => {
  const WorkOrders = sequelize.define(
    "WorkOrders",
    {
      WorkOrderNo: {
        type: DataTypes.STRING,
        allowNull: false,
        primaryKey: true,
        validate: {
          notEmpty: true,
        },
      },
      CustomerId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      SupplierID: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      QuotationId: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      Comments: DataTypes.TEXT,
      Attachments: DataTypes.STRING,
      EmailRecipients: DataTypes.STRING,
      Signature: DataTypes.STRING,
      TermsAndConditions: DataTypes.TEXT,
      GrandTotal: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      TaxAmount: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
       
       DealOwner: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      CreatedBy: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      Priority: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1, // 1: Medium, 2: High, 3: Low
      },
      Status: {
        type: DataTypes.ENUM("Draft", "Active", "Inactive", "Completed"),
        allowNull: false,
        defaultValue: "Inactive",
      },
      StartDate: DataTypes.DATE,
      EndDate: DataTypes.DATE,
      PurchaseOrderFromCustomerID: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      tableName: "WorkOrders",
      timestamps: true,
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
    }
  );
  WorkOrders.associate = (models) => {
    WorkOrders.belongsTo(models.Customers, {
      foreignKey: "CustomerId",
      as: "Customer",
    });
    WorkOrders.belongsTo(models.Suppliers, {
      foreignKey: "SupplierID",
      as: "Supplier",
    });
    WorkOrders.belongsTo(models.Quotations, {
      foreignKey: "QuotationId",
      as: "Quotation",
    });
    WorkOrders.belongsTo(models.Employees, {
      foreignKey: "DealOwner",
      as: "DealOwnerEmployee",
    });
    WorkOrders.belongsTo(models.Employees, {
      foreignKey: "CreatedBy",
      as: "Creator",
    });
    WorkOrders.belongsTo(models.PurchaseOrderFromCustomer, {
      foreignKey: "PurchaseOrderFromCustomerID",
      as: "PurchaseOrderFromCustomer",
    });
  };


  WorkOrders.beforeCreate(async (workOrder) => {
    const now = new Date();

    const currentYear = now.getFullYear();
    const fiscalYear =
      now.getMonth() + 1 >= 4
        ? `${currentYear}${(currentYear + 1).toString().slice(-2)}`
        : `${currentYear - 1}${currentYear.toString().slice(-2)}`;

    const month = String(now.getMonth() + 1).padStart(2, "0");

    const lastWO = await WorkOrders.findOne({
      where: {
        WorkOrderNo: {
          [sequelize.Op.like]: `WO${fiscalYear}${month}%`,
        },
      },
      order: [["WorkOrderNo", "DESC"]],
    });

    let seq = 1;
    if (lastWO) {
      const lastSeq = parseInt(lastWO.WorkOrderNo.slice(-3), 10);
      seq = lastSeq + 1;
    }

    const sequence = String(seq).padStart(3, "0");

    workOrder.WorkOrderNo = `WO${fiscalYear}${month}${sequence}`;
  });

  return WorkOrders;
};
