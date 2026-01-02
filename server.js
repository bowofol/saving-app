const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const User = require("./models/User");


const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/savingsApp")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

/* LOGIN ROUTE */
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(400).json({ success: false, message: "User not found" });
  }

  if (user.password !== password) {
    return res.status(400).json({ success: false, message: "Wrong password" });
  }

  res.json({
    success: true,
    message: "Login successful",
    user: {
      id: user._id,
      name: user.name,
      role: user.role
    }
  });
});
// GET all savings
app.get("/savers", async (req, res) => {
  const savers = await Saver.find().sort({ "history.date": -1 });
  res.json(savers);
});


// ADD savings
app.post("/savers", async (req, res) => {
  const { name, amount } = req.body;

  if (!name || !amount) {
    return res.status(400).json({ message: "Missing data" });
  }

  let saver = await Saver.findOne({ name });

  if (!saver) {
    saver = new Saver({
      name,
      total: Number(amount),
      history: [{ amount }]
    });
  } else {
    saver.total += Number(amount);
    saver.history.push({ amount });
  }

  await saver.save();
  res.json(saver);
});


// DELETE savings
app.delete("/savers/:id", async (req, res) => {
  await Saver.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

const Saver = require("./models/Saver");

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
