const express = require("express");
const router = express.Router();

let pastes = [];

// CREATE
router.post("/pastes", (req, res) => {
  const { content } = req.body;

  if (!content) {
    return res.status(400).json({ error: "Content required" });
  }

  const newPaste = {
    id: Date.now(),
    content,
    likes: 0,
  };

  pastes.push(newPaste);
  res.json(newPaste);
});

// GET ALL
router.get("/pastes", (req, res) => {
  res.json(pastes);
});

// DELETE
router.delete("/pastes/:id", (req, res) => {
  pastes = pastes.filter((p) => p.id != req.params.id);
  res.json({ message: "Deleted" });
});

// LIKE
router.post("/pastes/like/:id", (req, res) => {
  const paste = pastes.find((p) => p.id == req.params.id);

  if (paste) {
    paste.likes += 1;
  }

  res.json(paste);
});

module.exports = router;