import { useEffect, useState } from "react";
import { askQuestion, getDocuments } from "../services/api";

export default function AskAI() {
  const [question, setQuestion] = useState("");
  const [documents, setDocuments] = useState([]);
  const [documentId, setDocumentId] = useState("");
  const [mode, setMode] = useState("single");
  const [answer, setAnswer] = useState("");
  const [citations, setCitations] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getDocuments().then(res => setDocuments(res.data));
  }, []);

  const handleAsk = async () => {
    if (!question.trim()) return;

    setLoading(true);
    setAnswer("");
    setCitations([]);

    const res = await askQuestion({
      question,
      mode,
      documentId: mode === "single" ? documentId : undefined
    });

    setAnswer(res.data.answer);
    setCitations(res.data.citations);
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-700 mb-3">
          Ask AI
        </h2>

        <textarea
          placeholder="Type your question here..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          rows={3}
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <select
          value={mode}
          onChange={(e) => setMode(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2"
        >
          <option value="single">Single Document</option>
          <option value="all">All Documents</option>
        </select>

        {mode === "single" && (
          <select
            value={documentId}
            onChange={(e) => setDocumentId(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2"
          >
            <option value="">Select Document</option>
            {documents.map(doc => (
              <option key={doc._id} value={doc._id}>
                {doc.title}
              </option>
            ))}
          </select>
        )}
      </div>

      <button
        onClick={handleAsk}
        disabled={loading}
        className={`px-5 py-2 rounded-md text-white transition ${
          loading
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {loading ? "Asking..." : "Ask"}
      </button>

      {answer && (
        <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
          <h3 className="font-semibold text-gray-800 mb-2">
            Answer
          </h3>
          <p className="text-gray-700">{answer}</p>
        </div>
      )}

      {citations.length > 0 && (
        <div>
          <h4 className="font-semibold text-gray-700 mb-2">
            Citations
          </h4>

          <div className="space-y-2">
            {citations.map((c, i) => (
              <div
                key={i}
                className="bg-white border border-gray-200 rounded-md p-3 text-sm text-gray-600"
              >
                <span className="font-medium">
                  Chunk {c.chunkIndex}:
                </span>{" "}
                {c.snippet}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
