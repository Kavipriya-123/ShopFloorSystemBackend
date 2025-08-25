// const { AssemblyBOMs } = require("../../ORM/models");

// const updateAssemblyBOM = async (req, res) => {
//   try {
//     const { bomId } = req.params;
//     const [updated] = await AssemblyBOMs.update(req.body, {
//       where: { BOMId: bomId },
//     });
//     if (!updated)
//       return res
//         .status(404)
//         .json({ success: false, message: "Assembly BOM not found" });
//     const updatedBOM = await AssemblyBOMs.findByPk(bomId);
//     res.status(200).json({ success: true, data: updatedBOM });
//   } catch (error) {
//     res
//       .status(500)
//       .json({
//         success: false,
//         message: "Failed to update Assembly BOM",
//         error: error.message,
//       });
//   }
// };

// module.exports = updateAssemblyBOM;



const { AssemblyBoms, AssemblyParts } = require("../../ORM/models");
const { sequelize } = require("../../ORM/models");

const updateAssemblyBOM = async (req, res) => {
    const transaction = await sequelize.transaction();
    try {
        const { bomId } = req.params;
        const { parts, ...assemblyBomData } = req.body;

        const [updated] = await AssemblyBoms.update(assemblyBomData, {
            where: { bomId: bomId },
            transaction
        });

        if (!updated) {
            await transaction.rollback();
            return res.status(404).json({
                success: false,
                message: "Assembly BOM not found",
            });
        }

        // Delete existing parts and bulk create new ones
        if (parts) {
            await AssemblyParts.destroy({ where: { assemblyBomId: bomId }, transaction });
            const partsToCreate = parts.map(part => ({
                ...part,
                assemblyBomId: bomId
            }));
            await AssemblyParts.bulkCreate(partsToCreate, { transaction });
        }

        await transaction.commit();
        const updatedAssemblyBom = await AssemblyBoms.findByPk(bomId, {
            include: [{ model: AssemblyParts, as: 'Parts' }]
        });
        
        res.status(200).json({ success: true, data: updatedAssemblyBom });
    } catch (error) {
        await transaction.rollback();
        res.status(500).json({
            success: false,
            message: "Failed to update Assembly BOM",
            error: error.message,
        });
    }
};

module.exports = updateAssemblyBOM;