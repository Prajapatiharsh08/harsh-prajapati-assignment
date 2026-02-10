const mongoose = require("mongoose");
const Chunk = require("../models/chunk");
const { getRelevantChunks } = require("../retrieval");
const { askGemini } = require("../services/geminiService");

const askQuestion = async (req, res) => {
  try {
    const { question, mode, documentId } = req.body;

    let chunks = [];

    if (mode === "single") {

      if (!documentId || !mongoose.Types.ObjectId.isValid(documentId)) {
        return res.status(400).json({
          error: "Valid documentId is required for single mode"
        });
      }

      chunks = await Chunk.find({ documentId });

    } else {
      chunks = await Chunk.find();
    }

    const relevantChunks = getRelevantChunks(question, chunks);

    if (relevantChunks.length === 0) {
      return res.json({
        answer: "I don’t know based on the provided documents.",
        citations: []
      });
    }

    const answer = await askGemini(relevantChunks, question);

    const citations = relevantChunks.map(chunk => ({
      documentId: chunk.documentId,
      chunkIndex: chunk.chunkIndex,
      snippet: chunk.text.slice(0, 120) + "..."
    }));

    res.json({ answer, citations });

  } catch (error) {
    console.error("askQuestion error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = { askQuestion };
