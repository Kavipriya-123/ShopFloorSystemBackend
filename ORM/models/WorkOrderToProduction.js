"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("WorkOrders", {
      WorkOrderNo: {
        type: Sequelize.STRING,
        allowNull: false,
        primaryKey: true,
      },
      CustomerId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "Customers",
          key: "CustomerId",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      SupplierID: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: "Suppliers",
          key: "SupplierId",
        },
        onDelete: "SET NULL",
        onUpdate: "CASCADE",
      },
      QuotationId: {
        type: Sequelize.STRING,
        allowNull: true,
        references: {
          model: "Quotations",
          key: "QuotationId",
        },
        onDelete: "SET NULL",
        onUpdate: "CASCADE",
      },
      Comments: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      Attachments: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      EmailRecipients: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      Signature: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      TermsAndConditions: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      GrandTotal: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      TaxAmount: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      DealOwner: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      CreatedBy: {
        type: Sequelize.STRING,
        allowNull: false,
        references: {
          model: "Employees",
          key: "EmployeeId",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      Priority: {
         type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 1, // 1: Medium, 2: High, 3: Low
      },
      Status: {
        type: Sequelize.ENUM("Draft", "Active", "Inactive", "Completed"),// Inactive, Active and completed
        allowNull: false,
        defaultValue: "Inactive",
      },
      StartDate: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      EndDate: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      PurchaseOrderFromCustomerID: {
        type: Sequelize.STRING,
        allowNull: true,
        references: {
          model: "PurchaseOrderFromCustomer",
          key: "PurchaseOrderId", 
        },
        onDelete: "SET NULL",
        onUpdate: "CASCADE",
      },
      CreatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW,
      },
      UpdatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW,
      },
    });
  },

 
};
