const { MBOMs, MBOMParts } = require("../../ORM/models");
const { sequelize } = require("../../ORM/models");

const createMBOM = async (req, res) => {
  const transaction = await sequelize.transaction();
  try {
    const { mbomData, parts } = req.body;

    // Validate required fields
    if (!mbomData || 
        !mbomData.AssemblyBOMId || 
        !mbomData.CustomerId || 
        !mbomData.ProductId || 
        !mbomData.DocNo || 
        !mbomData.RevNo || 
        !mbomData.RevDate || 
        !mbomData.PreparedBy || 
        !mbomData.ApprovedBy) {
      return res.status(400).json({
        success: false,
        message: "Missing required MBOM fields",
      });
    }

    // Create MBOM within transaction
    const newMBOM = await MBOMs.create(mbomData, { transaction });

    // Create parts if they exist
    if (parts && parts.length > 0) {
      const partsWithMBOMId = parts.map(part => ({
        ...part,
        MBOMId: newMBOM.MBOMId
      }));
      await MBOMParts.bulkCreate(partsWithMBOMId, { transaction });
    }

    // Commit transaction
    await transaction.commit();

    // Fetch complete MBOM with parts
    const completeMBOM = await MBOMs.findByPk(newMBOM.MBOMId, {
      include: [{ model: MBOMParts, as: 'Parts' }]
    });

    res.status(201).json({ success: true, data: completeMBOM });
  } catch (error) {
    // Rollback transaction on error
    await transaction.rollback();
    res.status(500).json({
      success: false,
      message: "Failed to create MBOM",
      error: error.message,
    });
  }
};

module.exports = createMBOM;