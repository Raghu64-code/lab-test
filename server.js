const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const mongoose = require("./config/db");

const User = require("./models/User");
const { auth, blacklist } = require("./middleware/auth");

const app = express();
app.use(express.json());

connectDB();


// REGISTER
app.post("/register", async (req, res) => {
  const { email, password } = req.body;

  try {
    const hashed = await bcrypt.hash(password, 10);

    const user = new User({
      email,
      password: hashed,
    });

    await user.save();

    res.json({ msg: "User registered" });
  } catch (err) {
    res.status(500).json(err);
  }
});

// LOGIN
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.json({ msg: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.json({ msg: "Wrong password" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.json({ token });
  } catch (err) {
    res.status(500).json(err);
  }
});

// PROFILE
app.get("/profile", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch (err) {
    res.status(500).json(err);
  }
});

// LOGOUT
app.post("/logout", auth, (req, res) => {
  blacklist.push(req.token);
  res.json({ msg: "Logged out successfully" });
});

app.listen(3000, () => {
  console.log("server is running on port 3000");
});

 