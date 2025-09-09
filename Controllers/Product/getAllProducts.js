const { Products, Process } = require("../../ORM/models");

const getAllProducts = async (req, res) => {
  try {
    const products = await Products.findAll({
      include: [
        {
          model: Process,
          as: "processes", // alias used in associations
          through: { attributes: [] }, // hides join table columns if using belongsToMany
        },
      ],
    });

    res.status(200).json({ success: true, data: products });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch products with processes",
      error: error.message,
    });
  }
};

module.exports = getAllProducts;
