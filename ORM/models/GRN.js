// models/GRN.js
"use strict";
const { Op } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  const GRN = sequelize.define(
    "GRN",
    {
      GRNId: {
        type: DataTypes.STRING,
        allowNull: false,
        primaryKey: true,
      },
      GRNDate: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
      SupplierId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Suppliers',
          key: 'SupplierId'
        }
      },
      PurchaseOrderNo: {
        type: DataTypes.STRING,
        allowNull: false,
        references: {
          model: 'PurchaseOrderFromCustomer',
          key: 'PoId'
        }
      },
      ItemId: {
        type: DataTypes.STRING,
        allowNull: false,
        references: {
          model: 'Items',
          key: 'ItemId'
        }
      },
      QuantityReceived: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      UnitRate: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      TotalAmount: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      ReceivedBy: {
        type: DataTypes.STRING,
        allowNull: false,
        references: {
          model: 'Employees',
          key: 'EmployeesId'
        }
      },
      Status: {
        type: DataTypes.ENUM('Pending', 'Verified', 'Rejected'),
        allowNull: false,
        defaultValue: 'Pending'
      },
      Remarks: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      CreatedBy: {
        type: DataTypes.STRING,
        allowNull: false,
        references: {
          model: 'Employees',
          key: 'EmployeesId'
        }
      },
      UpdatedBy: {
        type: DataTypes.STRING,
        allowNull: true,
        references: {
          model: 'Employees',
          key: 'EmployeesId'
        }
      },
    },
    {
      tableName: "GRN",
      timestamps: true,
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
      hooks: {
        beforeValidate: async (grn, options) => {
          // Generate GRN number (GRN + YYMM + 3-digit sequence)
          const year = new Date().getFullYear().toString().slice(-2);
          const month = (new Date().getMonth() + 1).toString().padStart(2, '0');
          
          const latestGRN = await GRN.findOne({
            where: {
              GRNId: {
                [Op.like]: `GRN${year}${month}%`
              }
            },
            order: [['GRNId', 'DESC']],
            attributes: ['GRNId'],
            raw: true,
          });
          
          let nextSequence = 1;
          if (latestGRN) {
            const lastSequence = parseInt(latestGRN.GRNId.slice(-3), 10);
            nextSequence = lastSequence + 1;
          }
          
          grn.GRNId = `GRN${year}${month}${String(nextSequence).padStart(3, '0')}`;
        }
      }
    }
  );

  GRN.associate = function (models) {
    GRN.belongsTo(models.Suppliers, {
      foreignKey: "SupplierId",
      as: "Supplier",
    });
    GRN.belongsTo(models.PurchaseOrderFromCustomer, {
      foreignKey: "PurchaseOrderNo", 
      targetKey: "PoId",
      as: "PurchaseOrder",
    });
    GRN.belongsTo(models.Items, {
      foreignKey: "ItemId",
      as: "Item",
    });
    GRN.belongsTo(models.Employees, {
      foreignKey: "ReceivedBy",
      as: "Receiver",
    });
    GRN.belongsTo(models.Employees, {
      foreignKey: "CreatedBy",
      as: "Creator",
    });
    GRN.belongsTo(models.Employees, {
      foreignKey: "UpdatedBy",
      as: "Updater",
    });
  };

  return GRN;
};

