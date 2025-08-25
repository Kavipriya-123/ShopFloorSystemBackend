

const { 
    AssemblyBOMs,
    AssemblyParts
    // No need for Products, Customers, Employees imports
} = require("../../ORM/models");

const getAllAssemblyBOMs = async (req, res) => {
    try {
        const assemblyBoms = await AssemblyBOMs.findAll({
            include: [
                { 
                    model: AssemblyParts, 
                    as: "Parts" 
                }
                // Only include AssemblyParts - no other relationships
            ],
            order: [["CreatedAt", "DESC"]],
        });
        
        res.status(200).json({ 
            success: true, 
            data: assemblyBoms 
        });
    } catch (error) {
        console.error("Error fetching Assembly BOMs:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch Assembly BOMs",
            error: error.message,
        });
    }
};

module.exports = getAllAssemblyBOMs;