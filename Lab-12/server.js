const express = require("express");
const jwt = require("jsonwebtoken");
require("dotenv").config();
const authMiddleware = require("./middlewares/authMiddleware");

if (!process.env.JWT_SECRET) {
  console.log("Set JWT_SECRET in .env");
  process.exit(1);
}

const app = express();
app.use(express.json({ limit: "10kb" }));

// 1. Login -> generates JWT token
app.post("/login", (req, res) => {
  const { username, password } = req.body || {};

  if (typeof username !== "string" || !username.trim() || typeof password !== "string" || !password) {
    return res.status(400).send({ success: false, msg: "Enter username and password" });
  }

  const token = jwt.sign({ username: username.trim() }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });

  res.send({
    success: true,
    msg: "Login successful",
    token: token,
  });
});

// 2. Protected route -> uses authMiddleware
app.get("/profile", authMiddleware, (req, res) => {
  res.send({
    success: true,
    msg: "Welcome " + req.user.username,
    user: req.user,
  });
});

app.listen(3000, () => {
  console.log("Server started @3000");
});
