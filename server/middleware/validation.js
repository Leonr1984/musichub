const Joi = require("joi");

exports.validateRegister = (req, res, next) => {
  const schema = Joi.object({
    firstName: Joi.string().min(2).max(50).required(),
    lastName: Joi.string().min(2).max(50).required(),
    email: Joi.string().email().required(),
    password: Joi.string()
      .min(8)
      .pattern(
        new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d{4,})(?=.*[!@#$%^&*_-]).+$")
      )
      .required()
      .messages({
        "string.pattern.base":
          "Password must contain at least 1 uppercase, 1 lowercase, 4 numbers, and 1 special character (!@#$%^&*_-)",
      }),
  });

  const { error } = schema.validate(req.body);

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  next();
};

exports.validateLogin = (req, res, next) => {
  const schema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  });

  const { error } = schema.validate(req.body);

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  next();
};

exports.validateProduct = (req, res, next) => {
  const schema = Joi.object({
    name: Joi.string().min(2).max(100).required(),
    category: Joi.string()
      .valid(
        "Electric Guitars",
        "Acoustic Guitars",
        "Bass Guitars",
        "Digital Pianos",
        "Keyboards & Pianos",
        "Drums & Percussion",
        "Electronic Drums",
        "Wind Instruments",
        "Synthesizers",
        "Microphones",
        "Accessories"
      )
      .required(),
    brand: Joi.string().min(2).max(50).required(),
    price: Joi.number().min(0).required(),
    description: Joi.string().min(10).max(1000).required(),
    image: Joi.string().uri().required(),
    inStock: Joi.boolean(),
  });

  const { error } = schema.validate(req.body);

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  next();
};
