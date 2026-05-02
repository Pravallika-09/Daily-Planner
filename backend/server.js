const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let tasks = []; // in-memory storage

// GET
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// POST
app.post("/tasks", (req, res) => {
  const newTask = {
    _id: Date.now().toString(),
    title: req.body.title,
    category: req.body.category,
    day: req.body.day,
    month: req.body.month,
    year: req.body.year,
    done: false
  };

  tasks.push(newTask);
  res.json(newTask);
});

// PUT
app.put("/tasks/:id", (req, res) => {
  tasks = tasks.map(t =>
    t._id === req.params.id ? { ...t, done: !t.done } : t
  );
  res.json({ message: "updated" });
});

// DELETE
app.delete("/tasks/:id", (req, res) => {
  tasks = tasks.filter(t => t._id !== req.params.id);
  res.json({ message: "deleted" });
});

app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});