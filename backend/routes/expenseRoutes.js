const express = require("express");
const router = express.Router();
const db = require("../db");

// Add Expense
router.post("/add", (req, res) => {
  const { title, amount, category } = req.body;

  const sql = "INSERT INTO expenses (title, amount, category) VALUES (?, ?, ?)";

  db.query(sql, [title, amount, category], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Expense added" });
  });
});

// Get All Expenses
router.get("/", (req, res) => {
  db.query("SELECT * FROM expenses ORDER BY created_at DESC", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// Delete Expense
router.delete("/:id", (req, res) => {
  const sql = "DELETE FROM expenses WHERE id = ?";
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Deleted" });
  });
});

module.exports = router;