const express = require("express");
const Task = require("../models/Task");

const router = express.Router();

// Create
router.post("/", async (req, res) => {
  const task = await Task.create(req.body);
  res.json(task);
});

// Read All
// Get Tasks with Pagination
router.get("/", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 3; // 3 tasks per page

    const skip = (page - 1) * limit;

    const total = await Task.countDocuments();

    const tasks = await Task.find()
      .skip(skip)
      .limit(limit)
      .sort({ _id: -1 }); // latest first

    res.json({
      tasks,
      totalPages: Math.ceil(total / limit),
      currentPage: page
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// Update
router.put("/:id", async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(task);
});

// Delete
router.delete("/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
