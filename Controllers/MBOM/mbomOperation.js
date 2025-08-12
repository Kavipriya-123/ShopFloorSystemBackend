// controllers/mbom.controller.js
'use strict';

// Import the database models. This assumes your models/index.js is set up correctly.
const db = require('../../ORM/models');
const Mbom = db.Mbom;
const MbomPart = db.MbomPart;

/**
 * @description Create a new Mbom and its associated parts from parsed Excel data.
 * @param {object} req - Express request object, body contains the parsed data.
 * @param {object} res - Express response object.
 */
exports.createMbom = async (req, res) => {
    const parsedData = req.body;
    // Use a transaction to ensure that all database operations succeed or fail together.
    const transaction = await db.sequelize.transaction();

    try {
        // The parsedData is an object where keys are sheet names.
        for (const sheetName in parsedData) {
            const sheetData = parsedData[sheetName];
            const { header, parts } = sheetData;

            // 1. Create the main Mbom record for the sheet's header.
            const newMbom = await Mbom.create({
                SheetName: sheetName,
                ...header // Spread the rest of the header fields
            }, { transaction });

            // 2. Prepare the parts data with the new MbomId.
            const partsToCreate = parts.map(part => ({
                ...part,
                MbomId: newMbom.MbomId // Link each part to the created Mbom
            }));

            // 3. Bulk create all parts for the current sheet.
            if (partsToCreate.length > 0) {
                await MbomPart.bulkCreate(partsToCreate, { transaction });
            }
        }

        // If all operations were successful, commit the transaction.
        await transaction.commit();
        res.status(201).send({ message: "MBOM data imported successfully!" });

    } catch (error) {
        // If any operation fails, roll back the transaction.
        await transaction.rollback();
        console.error("Error during MBOM import:", error);
        res.status(500).send({
            message: "Failed to import MBOM data.",
            error: error.message
        });
    }
};

/**
 * @description Retrieve all Mbom records along with their associated parts.
 * @param {object} req - Express request object.
 * @param {object} res - Express response object.
 */
exports.findAllMboms = async (req, res) => {
    try {
        const mboms = await Mbom.findAll({
            // Include the associated MbomPart model to fetch parts for each Mbom.
            include: [{
                model: MbomPart,
                as: 'MbomParts' // This alias should match the one in your association if you defined one.
            }],
            // Order the results for consistency.
            order: [['SheetName', 'ASC']]
        });

        res.status(200).send(mboms);
    } catch (error) {
        console.error("Error fetching MBOMs:", error);
        res.status(500).send({
            message: "Failed to retrieve MBOM data.",
            error: error.message
        });
    }
};
