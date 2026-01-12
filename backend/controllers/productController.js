const Product = require("../models/Product");

// @desc    Get all products with pagination
// @route   GET /api/products?page=1&limit=10
// @access  Public

const getProducts = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const keyword = req.query.keyword
      ? {
          $or: [
            { name: { $regex: req.query.keyword, $options: "i" } },
            { description: { $regex: req.query.keyword, $options: "i" } },
          ],
        }
      : {};

    const category = req.query.category ? { category: req.query.category } : {};

    const size = req.query.size ? { size: req.query.size } : {};

    const priceFilter =
      req.query.minPrice && req.query.maxPrice
        ? {
            price: {
              $gte: Number(req.query.minPrice),
              $lte: Number(req.query.maxPrice),
            },
          }
        : {};

    const filter = {
      ...keyword,
      ...category,
      ...size,
      ...priceFilter,
    };

    const total = await Product.countDocuments(filter);

    const products = await Product.find(filter)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    res.json({
      products,
      page,
      pages: Math.ceil(total / limit),
      total,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProducts,
};

// @desc    Get single product by ID
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: "Product not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProducts,
  getProductById,
};
