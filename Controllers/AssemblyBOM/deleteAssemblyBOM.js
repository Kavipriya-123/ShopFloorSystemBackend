// const { AssemblyBOMs } = require("../../ORM/models");

// const deleteAssemblyBOM = async (req, res) => {
//   try {
//     const { bomId } = req.params;
//     const deleted = await AssemblyBOMs.destroy({ where: { BOMId: bomId } });
//     if (!deleted)
//       return res
//         .status(404)
//         .json({ success: false, message: "Assembly BOM not found" });
//     res.status(200).json({ success: true, message: "Assembly BOM deleted" });
//   } catch (error) {
//     res
//       .status(500)
//       .json({
//         success: false,
//         message: "Failed to delete Assembly BOM",
//         error: error.message,
//       });
//   }
// };

// module.exports = deleteAssemblyBOM;

const { AssemblyBoms, AssemblyParts } = require("../../ORM/models");
const { sequelize } = require("../../ORM/models");

const deleteAssemblyBOM = async (req, res) => {
    const transaction = await sequelize.transaction();
    try {
        const { bomId } = req.params;

        // Delete associated parts first
        await AssemblyParts.destroy({ where: { assemblyBomId: bomId }, transaction });

        // Delete the main BOM
        const deleted = await AssemblyBoms.destroy({ where: { bomId: bomId }, transaction });

        if (!deleted) {
            await transaction.rollback();
            return res.status(404).json({
                success: false,
                message: "Assembly BOM not found",
            });
        }

        await transaction.commit();
        res.status(200).json({ success: true, message: "Assembly BOM deleted successfully" });
    } catch (error) {
        await transaction.rollback();
        res.status(500).json({
            success: false,
            message: "Failed to delete Assembly BOM",
            error: error.message,
        });
    }
};

module.exports = deleteAssemblyBOM;