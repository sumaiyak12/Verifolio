import { useState } from "react";
import api from "../api/axios";

export default function InterviewPrep({ userId }) {
  const [questions, setQuestions] = useState("");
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

  const generate = async () => {
    const targetId = getTargetUserId();
    if (!targetId) {
      setQuestions("Please sign in to generate personalized interview questions.");
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/interview/generate", { userId: targetId });
      setQuestions(res.data.questions);
    } catch (e) {
      setQuestions(e.response?.data?.message || "Failed to generate questions.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="page-header">
        <h1 className="page-title">AI Technical Interview Generator</h1>
        <p className="page-desc">
          Generate tailored coding & architectural interview questions based on your verified skills and credentials.
        </p>
      </div>

      <button onClick={generate} disabled={loading} className="btn btn-primary" style={{ marginBottom: "20px" }}>
        {loading ? "⚡ Generating Questions..." : "Generate Interview Questions"}
      </button>

      {questions && (
        <div style={{ marginTop: "10px" }}>
          <h3 style={{ marginBottom: "12px", color: "var(--text-main)" }}>Targeted Question Set</h3>
          <pre>{questions}</pre>
        </div>
      )}
    </div>
  );
}