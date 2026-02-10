# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


1. Project Overview

This project is a Smart Knowledge Base application where users can add plain text documents and ask natural-language questions.

The system is designed so that:

AI answers are generated strictly from the uploaded documents

No external or hallucinated information is used

Each answer includes clear citations showing the source document and section

The main goal of this project was to demonstrate:

Backend API design

Frontend integration

Clear and explainable retrieval logic

Controlled and grounded AI usage

2. Development Approach

I followed a backend-first approach, then integrated the frontend, and finally worked on the AI layer.

This ensured that:

Core data flow was stable

APIs were testable independently

The system could be debugged step by step

3. Backend Development (First Phase)
3.1 Document Management APIs

I started by designing the backend using Node.js, Express, and MongoDB.

Implemented features:

Add a document (title + plain text content)

Fetch all documents

Delete a document

Each document stores:

id

title

content

createdAt

This phase ensured that basic CRUD functionality was stable before introducing any AI logic.

3.2 Text Chunking Logic

Once document storage was working, I implemented text chunking.

Each document’s content is split into chunks of ~700 characters

Each chunk stores:

chunkIndex

text

documentId

Chunking is performed at the backend level during document creation so that:

Large documents become manageable

The AI does not need to process the entire document at once

3.3 Retrieval Logic (Keyword-Based)

After chunking, I implemented a simple and explainable retrieval mechanism:

Extract keywords from the user’s question

Score each chunk based on keyword overlap

Sort chunks by relevance score

Select the top 3–5 most relevant chunks

This approach was chosen because:

Embeddings were not mandatory

The logic is transparent and easy to explain

It works well for small to medium datasets

4. Frontend Development (Second Phase)

After the backend APIs were stable, I moved to the React frontend (Vite).

Frontend features:

Add document form

View document list

Delete document

Ask AI questions

Toggle between:

Single document mode

All documents mode

Display AI answers and citations

The frontend communicates with the backend through clean API calls and updates the UI based on responses.

5. Prompt Design and Hallucination Control

To prevent hallucinated answers, strict prompt rules were enforced:

The AI must answer only using the provided context

If the answer is not present, it must respond with:

“I don’t know based on the provided documents.”

Only the retrieved relevant chunks are sent to the AI model, never the full document.

This ensures:

Grounded answers

Reduced noise

Better accuracy

6. Citations and Transparency

For every AI-generated answer, the system also returns:

documentId

chunkIndex

A short text snippet

This makes the system:

Transparent

Trustworthy

Easy to verify

7. Key Design Decisions

Backend-first development for stability

Chunking to reduce token usage and improve performance

Simple keyword-based retrieval for clarity and explainability

Strict AI grounding to avoid hallucinations

Modular folder structure for scalability and readability

8. Challenges and Learnings (AI Integration)

The AI integration phase was the most challenging part of this project.

I made multiple attempts to integrate the Gemini API and followed the official documentation carefully.
Despite setting up the SDK and API key, the API did not behave as expected.

I spent a significant amount of time debugging:

SDK configuration

API setup

Request formats

However, the root cause of the issue could not be fully identified within the given timeframe.

Although the integration is implemented at the code level, the API issue could not be completely resolved during development.

If given more time or guidance, I am confident I can:

Identify where the error is originating from

Correctly resolve the integration issue

9. Conclusion

This project demonstrates a clean and explainable Retrieval-Augmented Generation (RAG) workflow with a strong focus on correctness, transparency, and system design.

Even though the AI integration faced challenges, the overall architecture, retrieval logic, and prompt enforcement are correctly implemented and ready for further refinement.

During debugging, I also captured and shared screenshots of the exact error messages returned by the Gemini API, which helped document the issue clearly and communicate the problem effectively.