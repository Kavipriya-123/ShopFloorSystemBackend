// models/mbomPart.model.js
'use strict';

module.exports = (sequelize, DataTypes) => {
    // Define the MbomPart model which corresponds to the 'mbom_parts' table.
    const MbomPart = sequelize.define('MbomPart', {
        // Primary Key: A unique identifier for each part entry.
        MbomPartId: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false
        },
        // Foreign Key is defined in the association below.
        MbomId: {
            type: DataTypes.UUID,
            allowNull: false,
            references: {
                model: 'Mboms', // This is a reference to another model.
                key: 'MbomId',   // This is the column name of the referenced model.
            }
        },
        SINo: {
            type: DataTypes.STRING,
            allowNull: true
        },
        PartNo: {
            type: DataTypes.STRING,
            allowNull: true
        },
        Description: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        Quantity: {
            type: DataTypes.STRING,
            allowNull: true
        },
        Uom: {
            type: DataTypes.STRING,
            allowNull: true
        },
        MatSpecic: {
            type: DataTypes.STRING,
            allowNull: true
        },
        RawMat: {
            type: DataTypes.STRING,
            allowNull: true
        },
        FinishMat: {
            type: DataTypes.STRING,
            allowNull: true
        },
        CatCode: {
            type: DataTypes.STRING,
            allowNull: true
        },
        WeightInKg: {
            type: DataTypes.DECIMAL(10, 3),
            allowNull: true
        },
        Remarks: {
            type: DataTypes.TEXT,
            allowNull: true
        }
    }, {
        tableName: 'MbomParts',
        timestamps: true
    });

    // Define associations
    MbomPart.associate = function(models) {
        // An MbomPart belongs to one Mbom.
        MbomPart.belongsTo(models.Mbom, {
            foreignKey: 'MbomId',
            onDelete: 'CASCADE'
        });
    };

    return MbomPart;
};
