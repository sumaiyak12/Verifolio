import { useState } from "react";
import api from "../api/axios";

export default function ResumeChat({ userId }) {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const getTargetUserId = () => {
    if (userId) return userId;
    const rawUser = localStorage.getItem("user");
    if (rawUser) {
      const user = JSON.parse(rawUser);
      return user.id || user._id;
    }
    return null;
  };

  const ask = async () => {
    if (!question.trim()) return;

    const targetId = getTargetUserId();
    const userMsg = { role: "user", text: question };
    setMessages((prev) => [...prev, userMsg]);
    setQuestion("");
    setLoading(true);

    if (!targetId) {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "Please sign in to interact with your stored resume." }
      ]);
      setLoading(false);
      return;
    }

    try {
      const res = await api.post("/interview/resume-chat", { userId: targetId, question: userMsg.text });
      setMessages((prev) => [...prev, { role: "ai", text: res.data.answer }]);
    } catch (e) {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: e.response?.data?.message || "Could not retrieve resume insights." }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="page-header">
        <h1 className="page-title">AI Resume Assistant</h1>
        <p className="page-desc">
          Ask questions grounded specifically in your candidate resume experience, project work, and background.
        </p>
      </div>

      <div style={{ minHeight: "340px", maxHeight: "480px", overflowY: "auto", background: "rgba(10,15,30,0.6)", border: "1px solid var(--border-color)", borderRadius: "12px", padding: "16px", marginBottom: "16px" }}>
        {messages.length === 0 && (
          <div style={{ textAlign: "center", color: "var(--text-muted)", marginTop: "120px" }}>
            💡 Ask questions like <i>"What projects should I build next to highlight my React skills?"</i> or <i>"Summarize my backend experience."</i>
          </div>
        )}
        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              textAlign: m.role === "user" ? "right" : "left",
              margin: "12px 0"
            }}
          >
            <div
              style={{
                display: "inline-block",
                maxWidth: "80%",
                padding: "10px 16px",
                borderRadius: "14px",
                lineHeight: "1.5",
                fontSize: "0.95rem",
                background: m.role === "user" ? "linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-primary-hover) 100%)" : "rgba(30, 41, 59, 0.8)",
                color: "#fff",
                border: m.role === "ai" ? "1px solid var(--border-color)" : "none",
                boxShadow: "0 2px 8px rgba(0,0,0,0.2)"
              }}
            >
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ color: "var(--accent-secondary)", fontSize: "0.9rem", padding: "8px" }}>
            🤖 AI assistant is analyzing your resume...
          </div>
        )}
      </div>

      <div style={{ display: "flex", gap: "12px" }}>
        <input
          className="input-field"
          placeholder='Ask about your resume (e.g., "What are my top strengths?")'
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && ask()}
        />
        <button onClick={ask} disabled={loading || !question.trim()} className="btn btn-primary">
          Ask AI
        </button>
      </div>
    </div>
  );
}