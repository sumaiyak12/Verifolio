import { useState } from "react";
import api from "../api/axios";

export default function SkillGap({ userId }) {
  const [goal, setGoal] = useState("Frontend Developer");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getTargetUserId = () => {
    if (userId) return userId;
    const rawUser = localStorage.getItem("user");
    if (rawUser) {
      const user = JSON.parse(rawUser);
      return user.id || user._id;
    }
    return null;
  };

  const check = async () => {
    setError("");
    const targetId = getTargetUserId();
    if (!targetId) {
      setError("Please sign in to run a skill gap audit on your profile.");
      return;
    }

    setLoading(true);
    try {
      const res = await api.get(`/skill-gap/${targetId}`, { params: { goal } });
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to analyze skill gap.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="page-header">
        <h1 className="page-title">Skill Gap & Role Roadmap Analysis</h1>
        <p className="page-desc">
          Compare your current verified skills against career benchmarks and generate a tailored roadmap.
        </p>
      </div>

      <div style={{ display: "flex", gap: "16px", alignItems: "center", marginBottom: "24px" }}>
        <div style={{ flex: 1 }}>
          <label className="form-label">Select Target Role Goal</label>
          <select className="select-field" value={goal} onChange={(e) => setGoal(e.target.value)}>
            <option value="Frontend Developer">Frontend Developer</option>
            <option value="Backend Developer">Backend Developer</option>
            <option value="Full Stack Developer">Full Stack Developer</option>
          </select>
        </div>
        <button onClick={check} disabled={loading} className="btn btn-primary" style={{ alignSelf: "flex-end" }}>
          {loading ? "Analyzing..." : "Check Gap & Roadmap"}
        </button>
      </div>

      {error && (
        <div style={{ padding: "12px", background: "rgba(239, 68, 68, 0.15)", border: "1px solid rgba(239, 68, 68, 0.3)", borderRadius: "8px", color: "#fca5a5", marginBottom: "16px" }}>
          {error}
        </div>
      )}

      {result && (
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div className="grid-2">
            <div style={{ background: "rgba(34, 197, 94, 0.1)", border: "1px solid rgba(34, 197, 94, 0.25)", padding: "16px", borderRadius: "10px" }}>
              <h4 style={{ color: "#4ade80", marginBottom: "8px" }}>Acquired Skills ({result.have.length})</h4>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {result.have.length > 0 ? (
                  result.have.map((s) => (
                    <span key={s} style={{ background: "rgba(34, 197, 94, 0.2)", color: "#86efac", padding: "4px 10px", borderRadius: "20px", fontSize: "0.85rem" }}>
                      ✓ {s}
                    </span>
                  ))
                ) : (
                  <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>No matching skills yet</span>
                )}
              </div>
            </div>

            <div style={{ background: "rgba(239, 68, 68, 0.1)", border: "1px solid rgba(239, 68, 68, 0.25)", padding: "16px", borderRadius: "10px" }}>
              <h4 style={{ color: "#f87171", marginBottom: "8px" }}>Missing Required Skills ({result.missing.length})</h4>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {result.missing.length > 0 ? (
                  result.missing.map((s) => (
                    <span key={s} style={{ background: "rgba(239, 68, 68, 0.2)", color: "#fca5a5", padding: "4px 10px", borderRadius: "20px", fontSize: "0.85rem" }}>
                      ✗ {s}
                    </span>
                  ))
                ) : (
                  <span style={{ color: "#86efac", fontSize: "0.9rem" }}>You have all required skills for this role! 🎉</span>
                )}
              </div>
            </div>
          </div>

          <div style={{ marginTop: "12px" }}>
            <h3 style={{ marginBottom: "12px", color: "var(--text-main)" }}>Recommended Action Plan</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {result.roadmap.map((r) => (
                <div key={r.skill} style={{ padding: "14px", background: "rgba(255,255,255,0.03)", border: "1px solid var(--border-color)", borderRadius: "8px" }}>
                  <div style={{ fontWeight: "700", color: "var(--accent-secondary)", marginBottom: "4px" }}>
                    🚀 {r.skill}
                  </div>
                  <div style={{ fontSize: "0.95rem", color: "var(--text-muted)" }}>{r.suggestion}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}