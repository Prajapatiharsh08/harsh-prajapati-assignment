import Documents from "./pages/Documents";
import AskAI from "./pages/AskAI";

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1 className="text-center text-3xl">Smart Knowledge Base</h1>
      <Documents />
      <hr />
      <AskAI />
    </div>
  );
}
