const Product = require("../models/Product");

// ➕ ADD PRODUCT
exports.addProduct = async (req, res) => {
  try {
    const { title, price, description } = req.body;

    if (!title || !price) {
      return res.status(400).json({
        message: "Title and price are required",
      });
    }

    const product = await Product.create({
      title,
      price,
      description,
      user: req.user.id,
    });

    res.status(201).json({
      message: "Product added",
      product,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🌍 GET ALL PRODUCTS
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(products);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 👤 GET MY PRODUCTS
exports.getMyProducts = async (req, res) => {
  try {
    const products = await Product.find({ user: req.user.id })
      .sort({ createdAt: -1 });

    res.status(200).json(products);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🗑 DELETE PRODUCT (OWNER ONLY)
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // check ownership
    if (product.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await product.deleteOne();

    res.status(200).json({
      message: "Product deleted successfully",
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};exports.updateProduct = async (req, res) => {
  try {
    const { title, price, description } = req.body;

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // 🔒 ownership check
    if (product.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    product.title = title || product.title;
    product.price = price || product.price;
    product.description = description || product.description;

    const updatedProduct = await product.save();

    res.status(200).json({
      message: "Product updated successfully",
      product: updatedProduct,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};