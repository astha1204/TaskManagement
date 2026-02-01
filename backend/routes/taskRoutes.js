const express = require("express");
const Task = require("../models/Task");

const router = express.Router();

// ---------------- CREATE TASK ----------------
router.post("/", async (req, res) => {
  try {

    const { title, description, status } = req.body;

    const task = new Task({
      title,
      description,
      status: status || "Pending"
    });

    await task.save();

    res.json(task);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------------- GET TASKS (PAGINATION) ----------------
router.get("/", async (req, res) => {
  try {

    const page = parseInt(req.query.page) || 1;
    const limit = 3;

    const skip = (page - 1) * limit;

    const total = await Task.countDocuments();

    const tasks = await Task.find()
      .skip(skip)
      .limit(limit)
      .sort({ _id: -1 });

    res.json({
      tasks,
      totalPages: Math.ceil(total / limit),
      currentPage: page
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------------- UPDATE TASK ----------------
router.put("/:id", async (req, res) => {
  try {

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(task);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------------- DELETE TASK ----------------
router.delete("/:id", async (req, res) => {
  try {

    await Task.findByIdAndDelete(req.params.id);

    res.json({ message: "Deleted" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
