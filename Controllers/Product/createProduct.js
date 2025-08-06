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
