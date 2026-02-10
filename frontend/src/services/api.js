import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000"
});

export const createDocument = (data) =>
  API.post("/documents", data);

export const getDocuments = () =>
  API.get("/documents");

export const deleteDocument = (id) =>
  API.delete(`/documents/${id}`);

export const askQuestion = (data) =>
  API.post("/qa", data);
