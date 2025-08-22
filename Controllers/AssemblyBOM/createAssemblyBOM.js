
const { AssemblyBOMs, AssemblyParts } = require("../../ORM/models");
const { sequelize } = require("../../ORM/models");

const createAssemblyBOM = async (req, res) => {
    const transaction = await sequelize.transaction();
    try {
        const { assemblyBomData, parts } = req.body;

        // Basic validation
        if (!assemblyBomData || 
            !assemblyBomData.docNo || 
            !assemblyBomData.revNo || 
            !assemblyBomData.revDate || 
            !assemblyBomData.productId) {
            await transaction.rollback();
            return res.status(400).json({
                success: false,
                message: "Missing required Assembly BOM fields"
            });
        }

        // Prepare BOM data with only necessary fields
        const bomDataForCreation = {
            DocNo: assemblyBomData.docNo,
            RevNo: Number(assemblyBomData.revNo),
            RevDate: new Date(assemblyBomData.revDate),
            ProductId: Number(assemblyBomData.productId)
        };

        // Create Assembly BOM
        const newAssemblyBom = await AssemblyBOMs.create(bomDataForCreation, { 
            transaction,
            validate: true 
        });

        // Create parts if they exist
        if (Array.isArray(parts) && parts.length > 0) {
            const partsWithBomId = parts.map(part => ({
                AssemblyBomId: newAssemblyBom.BomId,
                SiNo: part.SiNo,
                DrawingPartNo: part.DrawingPartNo,
                Description: part.Description,
                QtyAsly: Number(part.QtyAsly) || 0,
                Uom: part.Uom,
                Type: part.Type,
                ProductCode: part.ProductCode,
                CATCode: part.CATCode,
                Remarks: part.Remarks
            }));
            
            await AssemblyParts.bulkCreate(partsWithBomId, { 
                transaction,
                validate: true
            });
        }

        await transaction.commit();

        // Fetch complete BOM with parts
        const completeAssemblyBom = await AssemblyBOMs.findByPk(newAssemblyBom.BomId, {
            include: [{ 
                model: AssemblyParts, 
                as: 'Parts'
            }]
        });

        return res.status(201).json({ 
            success: true, 
            message: "Assembly BOM created successfully",
            data: completeAssemblyBom 
        });

    } catch (error) {
        await transaction.rollback();
        console.error("Error creating Assembly BOM:", error);

        if (error.name === 'SequelizeForeignKeyConstraintError') {
            return res.status(400).json({
                success: false,
                message: "Invalid reference: Product does not exist",
                details: error.message
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to create Assembly BOM",
            error: error.message
        });
    }
};

module.exports = createAssemblyBOM;