const mongoose = require("mongoose");

const historySchema = new mongoose.Schema({
  amount: Number,
  date: {
    type: Date,
    default: Date.now
  }
});

const saverSchema = new mongoose.Schema({
  name: { type: String, required: true },
  total: { type: Number, default: 0 },
  history: [historySchema]
});

module.exports = mongoose.model("Saver", saverSchema);
