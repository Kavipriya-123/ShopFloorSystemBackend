// const {
//   AssemblyBOMs,
//   Products,
//   Customers,
//   Employees,
// } = require("../../ORM/models");

// const getAssemblyBOMById = async (req, res) => {
//   try {
//     const { bomId } = req.params;
//     if (!bomId)
//       return res
//         .status(400)
//         .json({ success: false, message: "BOM ID is required" });
//     const bom = await AssemblyBOMs.findByPk(bomId, {
//       include: [
//         { model: Products, as: "Product" },
//         { model: Customers, as: "Customer" },
//         {
//           model: Employees,
//           as: "Creator",
//           attributes: ["EmployeesId", "Name"],
//         },
//         {
//           model: Employees,
//           as: "Checker",
//           attributes: ["EmployeesId", "Name"],
//         },
//         {
//           model: Employees,
//           as: "Approver",
//           attributes: ["EmployeesId", "Name"],
//         },
//       ],
//     });
//     if (!bom)
//       return res
//         .status(404)
//         .json({ success: false, message: "Assembly BOM not found" });
//     res.status(200).json({ success: true, data: bom });
//   } catch (error) {
//     res
//       .status(500)
//       .json({
//         success: false,
//         message: "Failed to fetch Assembly BOM",
//         error: error.message,
//       });
//   }
// };

// module.exports = getAssemblyBOMById;


const {
    AssemblyBoms,
    AssemblyParts,
    Products,
    Customers,
    Employees,
} = require("../../ORM/models");

const getAssemblyBOMById = async (req, res) => {
    try {
        const { bomId } = req.params;
        if (!bomId)
            return res.status(400).json({ success: false, message: "BOM ID is required" });

        const assemblyBom = await AssemblyBoms.findByPk(bomId, {
            include: [
                { model: AssemblyParts, as: "Parts" },
                { model: Products, as: "Product" },
                { model: Customers, as: "Customer" },
                { model: Employees, as: "Creator", attributes: ["EmployeesId", "Name"] },
                { model: Employees, as: "Checker", attributes: ["EmployeesId", "Name"] },
                { model: Employees, as: "Approver", attributes: ["EmployeesId", "Name"] },
            ],
        });

        if (!assemblyBom)
            return res.status(404).json({ success: false, message: "Assembly BOM not found" });

        res.status(200).json({ success: true, data: assemblyBom });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch Assembly BOM",
            error: error.message,
        });
    }
};

module.exports = getAssemblyBOMById;