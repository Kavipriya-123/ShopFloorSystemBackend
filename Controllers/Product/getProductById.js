const { Products } = require("../../ORM/models");

const getProductById = async (req, res) => {
  try {
    const { productId } = req.params;
    if (!productId)
      return res
        .status(400)
        .json({ success: false, message: "Product ID is required" });
    const product = await Products.findByPk(productId);
    if (!product)
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    res.status(200).json({ success: true, data: product });
  } catch (error) {
    res
      .status(500)
      .json({
        success: false,
        message: "Failed to fetch product",
        error: error.message,
      });
  }
};

module.exports = getProductById;
