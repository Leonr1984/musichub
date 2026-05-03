const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
const connectDB = require("./config/db");

dotenv.config();

connectDB();

const app = express();

const limiter = rateLimit({
  windowMs: 24 * 60 * 60 * 1000,
  max: 1000,
  message: {
    message: "Too many requests from this IP, please try again after 24 hours",
  },
});

const authLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 20,
  message: {
    message: "Too many login attempts, please try again after an hour",
  },
});

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use("/api", limiter);
app.use("/api/auth", authLimiter);

app.use("/api/auth", require("./routes/auth"));
app.use("/api/products", require("./routes/products"));
app.use("/api/users", require("./routes/users"));
app.use("/api/reviews", require("./routes/reviews"));
app.use("/api/cart", require("./routes/cart"));
app.use("/api/admin", require("./routes/admin"));

app.get("/", (req, res) => {
  res.json({ message: "Welcome to MusicHub API" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
