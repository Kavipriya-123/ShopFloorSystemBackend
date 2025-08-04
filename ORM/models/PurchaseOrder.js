module.exports = (sequelize, DataTypes) => {
  const PurchaseOrder = sequelize.define('PurchaseOrders', {
    Id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    SlNo: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true
    },
    PrfNo: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true
    },
    RequestDate: {
      type: DataTypes.DATE,
      allowNull: false
    },
    WorkOrderNo: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    PartDescription: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    PartSpecification: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    PartCode: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    Quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 1
      }
    },
    RequiredByDate: {
      type: DataTypes.DATE,
      allowNull: false
    },
    RequestedBy: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    EnquiryNo: {
      type: DataTypes.STRING(50),
      allowNull: true
    },
    EnquiryDate: {
      type: DataTypes.DATE,
      allowNull: true
    },
    PoNo: {
      type: DataTypes.STRING(50),
      allowNull: true,
      unique: true
    },
    PoDate: {
      type: DataTypes.DATE,
      allowNull: true
    },
    SupplierName: {
      type: DataTypes.STRING(150),
      allowNull: true
    },
    ExpectedDeliveryDate: {
      type: DataTypes.DATE,
      allowNull: true
    },
    DeliveredDate: {
      type: DataTypes.DATE,
      allowNull: true
    },
    InvoiceNumber: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    InvoiceDate: {
      type: DataTypes.DATE,
      allowNull: true
    },
    InvoiceValue: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: true,
      validate: {
        min: 0
      }
    },
    Currency: {
      type: DataTypes.STRING(3),
      allowNull: true,
      defaultValue: 'INR'
    },
    TaxAmount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true
    },
    TotalAmount: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: true,
      validate: {
        min: 0
      }
    },
    PaymentTerms: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    DeliveryTerms: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    Status: {
      type: DataTypes.ENUM(
        'Draft',
        'Requested',
        'Approved',
        'PO Issued',
        'Partially Delivered',
        'Fully Delivered',
        'Invoiced',
        'Paid',
        'Cancelled'
      ),
      defaultValue: 'Draft'
    },
    Remarks: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    CreatedBy: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    UpdatedBy: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    IsActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  }, {
    tableName: 'PurchaseOrders',
    timestamps: true,
    paranoid: true,
    indexes: [
      {
        unique: true,
        fields: ['PrfNo']
      },
      {
        unique: true,
        fields: ['PoNo']
      },
      {
        fields: ['WorkOrderNo']
      },
      {
        fields: ['PartCode']
      },
      {
        fields: ['SupplierName']
      },
      {
        fields: ['Status']
      }
    ],
    hooks: {
      beforeValidate: (purchaseOrder) => {
        if (purchaseOrder.InvoiceValue && !purchaseOrder.TotalAmount) {
          purchaseOrder.TotalAmount = purchaseOrder.InvoiceValue;
        }
        if (purchaseOrder.InvoiceValue && purchaseOrder.TaxAmount) {
          purchaseOrder.TotalAmount = purchaseOrder.InvoiceValue + purchaseOrder.TaxAmount;
        }
      }
    }
  });

  PurchaseOrder.associate = (models) => {
//     PurchaseOrder.belongsTo(models.Supplier, {
//       foreignKey: 'SupplierId',
//       as: 'Supplier'
//     });
    
    PurchaseOrder.belongsTo(models.Employees, {
      foreignKey: 'RequestedById',
      as: 'RequestedByEmployee'
    });
    
    // PurchaseOrder.hasMany(models.PurchaseOrderItem, {
    //   foreignKey: 'PurchaseOrderId',
    //   as: 'Items'
    // });
    
    // PurchaseOrder.hasMany(models.PurchaseOrderDocument, {
    //   foreignKey: 'PurchaseOrderId',
    //   as: 'Documents'
    // });
  };

  return PurchaseOrder;
};