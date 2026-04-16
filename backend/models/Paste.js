const mongoose = require("mongoose");

const pasteSchema = new mongoose.Schema(
  {
    content: { type: String, required: true },
    userId: { type: String, required: true },
    likes: { type: Number, default: 0 },
  },
  { timestamps: true } // createdAt + updatedAt auto
);

module.exports = mongoose.model("Paste", pasteSchema);