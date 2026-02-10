const mongoose = require("mongoose");

const chunkSchema = new mongoose.Schema(
  {
    documentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Document",
      required: true
    },
    chunkIndex: Number,
    text: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Chunk", chunkSchema);
