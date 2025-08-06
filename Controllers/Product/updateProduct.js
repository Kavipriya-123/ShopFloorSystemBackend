const { Products } = require("../../ORM/models");

const updateProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    const [updated] = await Products.update(req.body, {
      where: { ProductId: productId },
    });
    if (!updated)
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    const updatedProduct = await Products.findByPk(productId);
    res.status(200).json({ success: true, data: updatedProduct });
  } catch (error) {
    res
      .status(500)
      .json({
        success: false,
        message: "Failed to update product",
        error: error.message,
      });
  }
};

module.exports = updateProduct;
