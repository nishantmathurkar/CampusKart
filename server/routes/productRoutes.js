const express = require("express");
const router = express.Router();

const {
  addProduct,
  getAllProducts,
  getMyProducts,
  deleteProduct,
  updateProduct,
} = require("../controllers/productController");

const authMiddleware = require("../middleware/authMiddleware");

// 🌍 Public feed
router.get("/all", getAllProducts);

// 👤 My products (protected)
router.get("/my", authMiddleware, getMyProducts);

// ➕ Add product (protected)
router.post("/add", authMiddleware, addProduct);

// 🗑 Delete product (owner only)
router.delete("/delete/:id", authMiddleware, deleteProduct);

// 🔄 Update product (owner only)
router.put("/update/:id", authMiddleware, updateProduct);

module.exports = router;