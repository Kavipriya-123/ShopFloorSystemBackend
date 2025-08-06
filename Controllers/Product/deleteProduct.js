const { Products } = require("../../ORM/models");

const deleteProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    const deleted = await Products.destroy({ where: { ProductId: productId } });
    if (!deleted)
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    res.status(200).json({ success: true, message: "Product deleted" });
  } catch (error) {
    res
      .status(500)
      .json({
        success: false,
        message: "Failed to delete product",
        error: error.message,
      });
  }
};

module.exports = deleteProduct;
