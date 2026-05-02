const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: String,
  category: String,
  day: Number,
  month: Number,
  year: Number,
  done: Boolean,
  createdAt: String
});

module.exports = mongoose.model("Task", taskSchema);