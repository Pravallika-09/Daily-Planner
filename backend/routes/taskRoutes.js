const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

// GET
router.get("/", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

// ADD
router.post("/", async (req, res) => {
  const task = new Task({
    title: req.body.title,
    category: req.body.category,
    day: req.body.day,
    month: req.body.month,
    year: req.body.year,
    done: false,
    createdAt: new Date().toLocaleString()
  });

  await task.save();
  res.json(task);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

// TOGGLE
router.put("/:id", async (req, res) => {
  const task = await Task.findById(req.params.id);
  task.done = !task.done;
  await task.save();
  res.json({ msg: "Updated" });
});

module.exports = router;