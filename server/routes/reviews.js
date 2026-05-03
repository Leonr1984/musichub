const express = require("express");
const router = express.Router();
const {
  addReview,
  getReviews,
  deleteReview,
} = require("../controllers/reviewController");
const auth = require("../middleware/auth");
const Joi = require("joi");

const validateReview = (req, res, next) => {
  const schema = Joi.object({
    rating: Joi.number().min(1).max(5).required(),
    comment: Joi.string().min(10).max(500).required(),
  });

  const { error } = schema.validate(req.body);

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  next();
};

router.post("/:productId", auth, validateReview, addReview);

router.get("/:productId", getReviews);

router.delete("/:productId/:reviewId", auth, deleteReview);

module.exports = router;
