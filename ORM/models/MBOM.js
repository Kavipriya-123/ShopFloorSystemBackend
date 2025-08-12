// models/mbom.model.js
'use strict';

module.exports = (sequelize, DataTypes) => {
    // Define the Mbom model which corresponds to the 'mboms' table in the database.
    const Mbom = sequelize.define('Mbom', {
        // Primary Key: A unique identifier for each MBOM record (each sheet header).
        MbomId: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4, // Automatically generate a UUID for new records.
            primaryKey: true,
            allowNull: false
        },
        // The name of the sheet from the original Excel file.
        SheetName: {
            type: DataTypes.STRING,
            allowNull: true
        },
        DocNo: {
            type: DataTypes.STRING,
            allowNull: true
        },
        RevNo: {
            type: DataTypes.STRING,
            allowNull: true
        },
        RevDate: {
            type: DataTypes.DATEONLY, // Stores date without time.
            allowNull: true
        },
        ProductName: {
            type: DataTypes.STRING,
            allowNull: true
        },
        ProductCode: {
            type: DataTypes.STRING,
            allowNull: true
        },
        SubAssemblyName: {
            type: DataTypes.STRING,
            allowNull: true
        },
        Model: {
            type: DataTypes.STRING,
            allowNull: true
        },
        ProductRevNo: {
            type: DataTypes.STRING,
            allowNull: true
        },
        SubAssemblyNo: {
            type: DataTypes.STRING,
            allowNull: true
        },
        BOMRevNo: {
            type: DataTypes.STRING,
            allowNull: true
        },
        BomRevDate: {
            type: DataTypes.DATEONLY,
            allowNull: true
        },
        VeplPartCode: {
            type: DataTypes.STRING,
            allowNull: true
        },
        PreparedBy: {
            type: DataTypes.STRING,
            allowNull: true
        },
        ApprovedBy: {
            type: DataTypes.STRING,
            allowNull: true
        },
        PreparedByDate: {
            type: DataTypes.DATEONLY,
            allowNull: true
        },
        ApprovedByDate: {
            type: DataTypes.DATEONLY,
            allowNull: true
        }
    }, {
        // Model options
        tableName: 'Mboms', // Explicitly define the table name
        timestamps: true    // Adds createdAt and updatedAt fields
    });

    // Define associations
    Mbom.associate = function(models) {
        // An Mbom has many MbomParts. The foreign key is defined in the MbomPart model.
        Mbom.hasMany(models.MbomPart, {
            foreignKey: 'MbomId',
            onDelete: 'CASCADE'
        });
    };

    return Mbom;
};
