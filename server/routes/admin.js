const express = require("express");
const router = express.Router();
const User = require("../models/User");
const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

router.get("/users", auth, admin, async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

router.put("/users/:userId/toggle-admin", auth, admin, async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user._id.toString() === req.user.id) {
      return res
        .status(400)
        .json({ message: "Cannot change your own admin status" });
    }

    user.isAdmin = !user.isAdmin;
    await user.save();

    res.json({
      message: `User ${
        user.isAdmin ? "promoted to admin" : "demoted to regular user"
      }`,
      user,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

router.delete("/users/:userId", auth, admin, async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user._id.toString() === req.user.id) {
      return res
        .status(400)
        .json({ message: "Cannot delete your own account" });
    }

    await User.findByIdAndDelete(req.params.userId);

    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

router.get("/popular-products", auth, admin, async (req, res) => {
  try {
    const users = await User.find().populate("favorites");

    const favoriteCounts = {};
    users.forEach((user) => {
      user.favorites.forEach((product) => {
        const productId = product._id.toString();
        favoriteCounts[productId] = (favoriteCounts[productId] || 0) + 1;
      });
    });

    const Product = require("../models/Product");
    const products = await Product.find();

    const productsWithFavCount = products.map((product) => ({
      ...product.toObject(),
      favoritesCount: favoriteCounts[product._id.toString()] || 0,
    }));

    productsWithFavCount.sort((a, b) => b.favoritesCount - a.favoritesCount);

    res.json(productsWithFavCount);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
