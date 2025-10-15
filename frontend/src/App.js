import React, { useState } from "react";
import axios from "axios";

function App() {
  const [customerName, setCustomerName] = useState("");
  const [chatText, setChatText] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSummarize = async () => {
    if (!chatText.trim()) return;
    setLoading(true);
    setSummary("");
    try {
      const res = await axios.post("http://127.0.0.1:8000/summarize", {
        customer_name: customerName || "Customer",
        chat_text: chatText,
      });
      setSummary(res.data.summary);
    } catch (err) {
      setSummary("⚠️ Error summarizing chat. Please check backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      display: "flex", 
      flexDirection: "column", 
      alignItems: "center", 
      justifyContent: "center", 
      minHeight: "100vh",
      backgroundColor: "#0f172a", 
      color: "white", 
      fontFamily: "sans-serif",
      padding: "2rem"
    }}>
      <h1 style={{ color: "#38bdf8", marginBottom: "1rem" }}>
        Sita Infobytes – AI Chat Summarizer
      </h1>
      <input
        style={{ width: "400px", padding: "0.6rem", marginBottom: "1rem", borderRadius: "6px" }}
        type="text"
        placeholder="Customer name (optional)"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
      />
      <textarea
        style={{ width: "400px", height: "200px", padding: "0.6rem", borderRadius: "6px" }}
        placeholder="Paste customer chat transcript here..."
        value={chatText}
        onChange={(e) => setChatText(e.target.value)}
      />
      <button
        onClick={handleSummarize}
        style={{
          marginTop: "1rem",
          padding: "0.6rem 1.2rem",
          backgroundColor: "#38bdf8",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          color: "white",
          fontWeight: "bold"
        }}
        disabled={loading}
      >
        {loading ? "Summarizing..." : "Summarize Chat"}
      </button>
      {summary && (
        <div style={{
          marginTop: "2rem",
          backgroundColor: "#1e293b",
          padding: "1rem",
          borderRadius: "8px",
          width: "400px",
          whiteSpace: "pre-wrap"
        }}>
          <h3 style={{ color: "#38bdf8" }}>Summary:</h3>
          <p>{summary}</p>
        </div>
      )}
    </div>
  );
}

export default App;
