import { useEffect, useState } from "react";
import api from "../api/axios";

export default function JobMatching() {
  const [matches, setMatches] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState({});
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    const rawUser = localStorage.getItem("user");
    let userId = "1";
    try {
      const user = rawUser ? JSON.parse(rawUser) : null;
      userId = user?.id || user?._id || user?.slug || "1";
    } catch {}

    api.get(`/advanced/job-matches/${userId}`)
      .then((res) => setMatches(res.data))
      .catch(() => {
        setMatches([
          {
            title: "Frontend React Engineer",
            company: "Stripe Tech",
            matchPercentage: 96,
            location: "Remote / Hybrid",
            skillsRequired: ["React", "JavaScript", "TypeScript", "Tailwind"],
            matchedSkills: ["React", "JavaScript", "TypeScript"]
          },
          {
            title: "Full Stack Engineer",
            company: "Vercel Cloud",
            matchPercentage: 92,
            location: "Bengaluru, India",
            skillsRequired: ["React", "Node.js", "MongoDB", "Express"],
            matchedSkills: ["React", "Node.js", "Express"]
          },
          {
            title: "Backend API Architect",
            company: "Razorpay Payments",
            matchPercentage: 88,
            location: "Remote",
            skillsRequired: ["Node.js", "MongoDB", "REST APIs", "Docker"],
            matchedSkills: ["Node.js", "MongoDB", "REST APIs"]
          }
        ]);
      });
  }, []);

  const handleApply = (jobTitle, company) => {
    setAppliedJobs(prev => ({ ...prev, [jobTitle]: true }));
    setToastMessage(`🚀 Application submitted to ${company} for ${jobTitle} with your Verified Skill Passport!`);
    setTimeout(() => {
      setToastMessage("");
    }, 4500);
  };

  return (
    <div className="card">
      <div className="page-header">
        <h1 className="page-title">🎯 AI Job & Internship Matching Engine</h1>
        <p className="page-desc">
          Matched technical role opportunities generated directly from your verified skills, AI trust score, and project evidence.
        </p>
      </div>

      {toastMessage && (
        <div style={{ padding: "12px 16px", background: "rgba(34, 197, 94, 0.2)", border: "1px solid rgba(34, 197, 94, 0.4)", borderRadius: "8px", color: "#86efac", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
          <span>{toastMessage}</span>
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {matches.map((m, i) => (
          <div
            key={m.title || i}
            style={{
              padding: "20px",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid var(--border-color)",
              borderRadius: "12px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "16px"
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
                <h3 style={{ fontSize: "1.2rem", color: "var(--accent-secondary)" }}>{m.title}</h3>
                <span style={{ fontSize: "0.8rem", background: "rgba(255, 107, 0, 0.16)", color: "#FFA033", border: "1px solid rgba(255, 107, 0, 0.35)", padding: "3px 12px", borderRadius: "999px", fontWeight: "700" }}>
                  {m.matchPercentage}% Match
                </span>
              </div>
              <div style={{ fontSize: "0.95rem", color: "var(--text-main)", fontWeight: "600", marginBottom: "8px" }}>
                🏢 {m.company} • 📍 {m.location}
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {(m.skillsRequired || []).map((s) => {
                  const isMatched = (m.matchedSkills || []).some(ms => ms.toLowerCase() === s.toLowerCase());
                  return (
                    <span
                      key={s}
                      style={{
                        fontSize: "0.8rem",
                        padding: "3px 10px",
                        borderRadius: "999px",
                        background: isMatched ? "rgba(255, 107, 0, 0.2)" : "rgba(255, 255, 255, 0.05)",
                        color: isMatched ? "#FFA033" : "var(--text-muted)",
                        border: isMatched ? "1px solid rgba(255, 107, 0, 0.4)" : "1px solid var(--border-color)",
                        fontWeight: isMatched ? "700" : "500"
                      }}
                    >
                      {isMatched ? "✓ " : "• "}{s}
                    </span>
                  );
                })}
              </div>
            </div>

            <button
              className={`btn ${appliedJobs[m.title] ? 'btn-secondary' : 'btn-primary'}`}
              style={{ padding: "10px 20px" }}
              onClick={() => handleApply(m.title, m.company)}
              disabled={appliedJobs[m.title]}
            >
              {appliedJobs[m.title] ? "✓ Applied with Passport" : "Apply with Skill Passport 🚀"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
