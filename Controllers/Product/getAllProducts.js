const { Products } = require("../../ORM/models");

const getAllProducts = async (req, res) => {
  try {
    const products = await Products.findAll();
    res.status(200).json({ success: true, data: products });
  } catch (error) {
    res
      .status(500)
      .json({
        success: false,
        message: "Failed to fetch products",
        error: error.message,
      });
  }
};

module.exports = getAllProducts;
