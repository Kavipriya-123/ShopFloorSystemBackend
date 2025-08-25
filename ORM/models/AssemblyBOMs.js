


'use strict';

module.exports = (sequelize, DataTypes) => {
    const AssemblyBOMs = sequelize.define('AssemblyBOMs', {
        BomId: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,
            field: 'BOMId'
        },
        DocNo: {
            type: DataTypes.STRING,
            allowNull: false,
            field: 'DocNo'
        },
        RevNo: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'RevNo'
        },
        RevDate: {
            type: DataTypes.DATEONLY,
            allowNull: false,
            field: 'RevDate'
        },
        // Changed employee-related columns to be explicitly nullable
        PreparedBy: {
            type: DataTypes.INTEGER,
            allowNull: true,  // Must be true for ON DELETE SET NULL
            field: 'PreparedBy',
            references: {
                model: 'Employees',
                key: 'EmployeesId'
            }
        },
        CheckedBy: {
            type: DataTypes.INTEGER,
            allowNull: true,  // Must be true for ON DELETE SET NULL
            field: 'CheckedBy',
            references: {
                model: 'Employees',
                key: 'EmployeesId'
            }
        },
        ApprovedBy: {
            type: DataTypes.INTEGER,
            allowNull: true,  // Must be true for ON DELETE SET NULL
            field: 'ApprovedBy',
            references: {
                model: 'Employees',
                key: 'EmployeesId'
            }
        },
        CustomerId: {
            type: DataTypes.INTEGER,
            allowNull: true,
            field: 'CustomerId'
        },
        ProductId: {
            type: DataTypes.INTEGER,
            allowNull: true,
            field: 'ProductId'
        },
        CreatedAt: {
            type: DataTypes.DATE,
            allowNull: false,
            field: 'CreatedAt'
        },
        UpdatedAt: {
            type: DataTypes.DATE,
            allowNull: false,
            field: 'UpdatedAt'
        }
    }, {
        tableName: 'AssemblyBOMs',
        timestamps: true,
        createdAt: 'CreatedAt',
        updatedAt: 'UpdatedAt'
    });

    AssemblyBOMs.associate = function(models) {
        // Product relationship
        AssemblyBOMs.belongsTo(models.Products, {
            foreignKey: {
                name: 'ProductId',
                allowNull: true
            },
            onDelete: 'SET NULL',
            as: 'Product'
        });

        // Customer relationship
        AssemblyBOMs.belongsTo(models.Customers, {
            foreignKey: {
                name: 'CustomerId',
                allowNull: true
            },
            onDelete: 'SET NULL',
            as: 'Customer'
        });

        // Employee relationships with explicit references
        AssemblyBOMs.belongsTo(models.Employees, {
            foreignKey: {
                name: 'PreparedBy',
                allowNull: true,
                references: {
                    model: 'Employees',
                    key: 'EmployeesId'
                }
            },
            onDelete: 'SET NULL',
            as: 'Preparer'
        });

        AssemblyBOMs.belongsTo(models.Employees, {
            foreignKey: {
                name: 'CheckedBy',
                allowNull: true,
                references: {
                    model: 'Employees',
                    key: 'EmployeesId'
                }
            },
            onDelete: 'SET NULL',
            as: 'Checker'
        });

        AssemblyBOMs.belongsTo(models.Employees, {
            foreignKey: {
                name: 'ApprovedBy',
                allowNull: true,
                references: {
                    model: 'Employees',
                    key: 'EmployeesId'
                }
            },
            onDelete: 'SET NULL',
            as: 'Approver'
        });

        // AssemblyParts relationship
      AssemblyBOMs.hasMany(models.AssemblyParts, {
            foreignKey: 'AssemblyBomId',
            sourceKey: 'BomId',
            onDelete: 'CASCADE',
            as: 'Parts'
        });
    };

    return AssemblyBOMs;
};