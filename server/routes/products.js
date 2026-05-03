const express = require("express");
const router = express.Router();
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getCategories,
} = require("../controllers/productController");
const auth = require("../middleware/auth");
const admin = require("../middleware/admin");
const { validateProduct } = require("../middleware/validation");

router.get("/categories", getCategories);

router.get("/", getAllProducts);

router.get("/:id", getProductById);

router.post("/", auth, admin, validateProduct, createProduct);

router.put("/:id", auth, admin, validateProduct, updateProduct);

router.delete("/:id", auth, admin, deleteProduct);

module.exports = router;
