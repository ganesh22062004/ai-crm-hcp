import { useState } from "react";
import "./App.css";

function App() {
  const [hcpName, setHcpName] = useState("");
  const [interactionType, setInteractionType] = useState("");
  const [notes, setNotes] = useState("");
  const [aiPrompt, setAiPrompt] = useState("");

  const saveInteraction = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/save", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          hcpName,
          interactionType,
          notes,
        }),
      });

      const data = await response.json();
      alert(data.message);
    } catch (error) {
      alert("Failed to connect to backend");
      console.error(error);
    }
  };

  const sendToAI = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: aiPrompt,
        }),
      });

      const data = await response.json();
      alert(data.response);
    } catch (error) {
      alert("Failed to connect AI");
      console.error(error);
    }
  };

  return (
    <div className="container">
      <h1>AI CRM HCP</h1>

      <h2>Log Interaction Screen</h2>

      <input
        type="text"
        placeholder="HCP Name"
        value={hcpName}
        onChange={(e) => setHcpName(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Interaction Type"
        value={interactionType}
        onChange={(e) => setInteractionType(e.target.value)}
      />

      <br /><br />

      <textarea
        placeholder="Interaction Notes"
        rows={5}
        cols={40}
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />

      <br /><br />

      <button onClick={saveInteraction}>
        Save Interaction
      </button>

      <hr />

      <h2>AI Assistant</h2>

      <textarea
        placeholder="Talk to AI... Example: I met Dr. Ramesh today and discussed diabetes treatment."
        rows={5}
        cols={40}
        value={aiPrompt}
        onChange={(e) => setAiPrompt(e.target.value)}
      />

      <br /><br />

      <button onClick={sendToAI}>
        Send to AI
      </button>
    </div>
  );
}

export default App;