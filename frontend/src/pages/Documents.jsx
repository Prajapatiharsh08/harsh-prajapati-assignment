import { useEffect, useState } from "react";
import {
  createDocument,
  getDocuments,
  deleteDocument
} from "../services/api";

export default function Documents() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [documents, setDocuments] = useState([]);

  const loadDocuments = async () => {
    const res = await getDocuments();
    setDocuments(res.data);
  };

  useEffect(() => {
    loadDocuments();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createDocument({ title, content });
    setTitle("");
    setContent("");
    loadDocuments();
  };

  const handleDelete = async (id) => {
    await deleteDocument(id);
    loadDocuments();
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Add Document
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <input
            type="text"
            placeholder="Document Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <textarea
            placeholder="Document Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={5}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
          >
            Add Document
          </button>
        </form>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Documents
        </h2>

        {documents.length === 0 ? (
          <p className="text-gray-500">
            No documents added yet.
          </p>
        ) : (
          <div className="space-y-3">
            {documents.map((doc) => (
              <div
                key={doc._id}
                className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-md p-3"
              >
                <span className="font-medium text-gray-800">
                  {doc.title}
                </span>

                <button
                  onClick={() => handleDelete(doc._id)}
                  className="text-sm bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
