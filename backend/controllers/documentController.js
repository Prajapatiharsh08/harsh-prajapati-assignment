const Document = require("../models/document");
const Chunk = require("../models/chunk");
const { chunkText } = require("../chunking");

const createDocument = async (req, res) => {
  try {
    const { title, content } = req.body;

    const document = await Document.create({ title, content });

    const chunks = chunkText(content);
    const chunkDocs = chunks.map(chunk => ({
      ...chunk,
      documentId: document._id
    }));

    await Chunk.insertMany(chunkDocs);

    res.status(201).json(document);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getDocuments = async (req, res) => {
  const docs = await Document.find().sort({ createdAt: -1 });
  res.json(docs);
};

const deleteDocument = async (req, res) => {
  await Chunk.deleteMany({ documentId: req.params.id });
  await Document.findByIdAndDelete(req.params.id);
  res.json({ message: "Document deleted" });
};

module.exports = {
  createDocument,
  getDocuments,
  deleteDocument
};
