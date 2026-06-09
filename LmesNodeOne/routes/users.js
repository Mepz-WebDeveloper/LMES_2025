var express = require("express");
var router = express.Router();
const Users = require("../models/user-models");
const bcrypt = require("bcrypt");
const connectDB = require("../db");
const jwt = require("jsonwebtoken");
//Activate DB connection
connectDB();
const Authorization = (req, res, next) => {
  const taken = req.headers.authorization;
  jwt.verify(taken, "Password", (err, user) => {
    if (err) {
      return res.status(400).json({ error: "Password Authorization Failed" });
    }
    if (user.role == "WebDeveloper") {
      next();
    } else {
      return res.status(400).json({ error: "Authorization Failed" });
    }
  });
};
router.get("/", function (req, res) {
  res.send("respond with a resource");
});
//Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and Password Required" });
    }
    const validateUser = await Users.findOne({ email });
    if (!validateUser) {
      return res.status(400).json({ error: "No user Found" });
    }
    const isMatch = bcrypt.compare(validateUser.password, password);
    if (!isMatch) {
      return res.status(400).json({ error: "Password Incorrect" });
    }
    const token = jwt.sign(
      { userName: email, role: "WebDeveloper" },
      "Password",
      { expiresIn: "1h" },
    );
    res.send(token);
  } catch (e) {
    console.log(e);
  }
});
//Register
router.post("/register", Authorization, async (req, res) => {
  try {
    const { userName, email, phone, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password required" });
    }
    const existingUser = await Users.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await Users.create({
      userName,
      email,
      phone,
      password: hashedPassword,
    });
    res.status(201).json({ message: "User created", userId: user._id });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ error: "Server error" });
  }
});

router.post("/add-address", Authorization, async (req, res) => {
  const { userName, address } = req.body;
  await Users.updateMany({ userName: userName }, { address: address });
  return res.send("Address added Successfully");
});

module.exports = router;
