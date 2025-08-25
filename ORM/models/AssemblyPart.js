
// models/assemblyPart.js
'use strict';

module.exports = (sequelize, DataTypes) => {
    // Define the AssemblyPart model which corresponds to the 'AssemblyParts' table.
    const AssemblyParts = sequelize.define('AssemblyParts', {
        // Primary Key: A unique identifier for each part entry.
        PartId: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false,
            field: 'PartId'
        },
        // Foreign Key is defined in the association below.
            AssemblyBomId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'AssemblyBomId',
            references: {
                model: 'AssemblyBOMs',  // Match exact table name casing
                key: 'BOMId'
            }
        },
        SiNo: {
            type: DataTypes.STRING,
            allowNull: true,
            field: 'SiNo'
        },
        DrawingPartNo: {
            type: DataTypes.STRING,
            allowNull: true,
            field: 'DrawingPartNo'
        },
        Description: {
            type: DataTypes.STRING,
            allowNull: true,
            field: 'Description'
        },
        QtyAsly: {
            type: DataTypes.INTEGER,
            allowNull: true,
            field: 'QtyAsly'
        },
        Uom: {
            type: DataTypes.STRING,
            allowNull: true,
            field: 'UOM'
        },
        Type: {
            type: DataTypes.STRING,
            allowNull: true,
            field: 'Type'
        },
        ProductCode: {
            type: DataTypes.STRING,
            allowNull: true,
            field: 'ProductCode'
        },
        CatCode: {
            type: DataTypes.STRING,
            allowNull: true,
            field: 'CATCode'
        },
        Remarks: {
            type: DataTypes.STRING,
            allowNull: true,
            field: 'Remarks'
        },
    }, {
        tableName: 'AssemblyParts',
        timestamps: false
    });

    // Define associations
    AssemblyParts.associate = function(models) {
        // An AssemblyPart belongs to one AssemblyBom.
        AssemblyParts.belongsTo(models.AssemblyBOMs, {
            foreignKey: 'AssemblyBomId',
            targetKey: 'BomId',
            onDelete: 'CASCADE'
        });
    };

    return AssemblyParts;
};
