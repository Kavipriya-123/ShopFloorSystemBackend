// const { Products, Process, ProductProcess } = require("../../ORM/models");

// const createProduct = async (req, res) => {
//   const transaction = await Products.sequelize.transaction(); // start transaction

//   try {
//     const { Name, Code, Model, RevNo, Processes } = req.body;

//     // 1. Create the product
//     const newProduct = await Products.create(
//       { Name, Code, Model, RevNo },
//       { transaction }
//     );

//     // 2. If processes are provided, create entries in ProductProcess
//     if (Processes && Processes.length > 0) {
//       for (let i = 0; i < Processes.length; i++) {
//         const procName = Processes[i];

//         // Find process from master table
//         const process = await Process.findOne({
//           where: { Name: procName },
//           transaction,
//         });

//         if (process) {
//           await ProductProcess.create(
//             {
//               ProductId: newProduct.ProductId,
//               ProcessId: process.OpNo, // assuming OpNo is PK in Process table
//               StepOrder: i + 1,
//               Status: "Pending",
//             },
//             { transaction }
//           );
//         }
//       }
//     }

//     // 3. Commit transaction
//     await transaction.commit();

//     res.status(201).json({
//       success: true,
//       message: "Product created successfully with processes",
//       data: newProduct,
//     });
//   } catch (error) {
//     await transaction.rollback();
//     console.error("Error creating product:", error);

//     res.status(500).json({
//       success: false,
//       message: "Failed to create product",
//       error: error.message,
//     });
//   }
// };

// module.exports = createProduct;


const { Products } = require("../../ORM/models");

const createProduct = async (req, res) => {
  try {
    const newProduct = await Products.create(req.body);
    res.status(201).json({ success: true, data: newProduct });
  } catch (error) {
    res
      .status(500)
      .json({
        success: false,
        message: "Failed to create product",
        error: error.message,
      });
  }
};

module.exports = createProduct;