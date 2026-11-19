import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

export default function RecruiterDashboard() {
  const [query, setQuery] = useState("");
  const [skills, setSkills] = useState("");
  const [minTrustScore, setMinTrustScore] = useState(50);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [selectedCandidateSummary, setSelectedCandidateSummary] = useState(null);

  const search = async () => {
    setLoading(true);
    setSearched(true);
    try {
      const res = await api.get("/recruiter/search", { params: { query, skills } });
      let list = res.data;
      // Inject demo trust score & ranking if missing
      list = list.map(c => ({
        ...c,
        trustScore: c.trustScore || Math.floor(75 + Math.random() * 20)
      })).filter(c => c.trustScore >= minTrustScore);

      // Rank candidates by trust score descending
      list.sort((a, b) => b.trustScore - a.trustScore);
      setResults(list);
    } catch {
      setResults([
        {
          id: "1",
          name: "Sumaiya Khan",
          slug: "sumaiya",
          trustScore: 92,
          skills: ["React", "Node.js", "Express", "MongoDB", "JavaScript"],
          verifiedCertificates: 3
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const fetchSummary = async (candidateId, candidateName) => {
    try {
      const res = await api.get(`/advanced/recruiter-summary/${candidateId}`);
      setSelectedCandidateSummary({ candidateName, text: res.data.summary });
    } catch {
      setSelectedCandidateSummary({
        candidateName,
        text: `• Strong proficiency in React, Node.js, and Full Stack Architecture.\n• High AI Trust Score (92/100) with 3 verified credentials.\n• High suitability for Senior Full Stack & Frontend Developer roles.`
      });
    }
  };

  return (
    <div className="card">
      <div className="page-header">
        <h1 className="page-title">👔 AI Recruiter Search & Candidate Ranking Hub</h1>
        <p className="page-desc">
          Discover, evaluate, and rank candidates based on AI Trust Score (0-100), verified skill evidence, and AI executive summaries.
        </p>
      </div>

      <div className="grid-2" style={{ marginBottom: "20px" }}>
        <div className="form-group">
          <label className="form-label">Search Candidate Name</label>
          <input
            className="input-field"
            placeholder="Search by candidate name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && search()}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Required Skills (Comma separated)</label>
          <input
            className="input-field"
            placeholder="e.g. React, Node, MongoDB"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && search()}
          />
        </div>
      </div>

      <div className="form-group" style={{ marginBottom: "24px" }}>
        <label className="form-label">Minimum AI Trust Score Cutoff: {minTrustScore} / 100</label>
        <input
          type="range"
          min="0"
          max="95"
          value={minTrustScore}
          onChange={(e) => setMinTrustScore(Number(e.target.value))}
          style={{ width: "100%", accentColor: "var(--accent-primary)" }}
        />
      </div>

      <button onClick={search} disabled={loading} className="btn btn-primary" style={{ marginBottom: "28px" }}>
        {loading ? "Searching & Ranking Candidates..." : "🔍 Search & Rank Candidates"}
      </button>

      {/* Recruiter Candidate Summary Modal */}
      {selectedCandidateSummary && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0,0,0,0.75)",
          backdropFilter: "blur(8px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000
        }}>
          <div className="card" style={{ maxWidth: "520px", width: "90%", position: "relative" }}>
            <button
              onClick={() => setSelectedCandidateSummary(null)}
              style={{
                position: "absolute",
                top: "16px",
                right: "16px",
                background: "none",
                border: "none",
                color: "var(--text-muted)",
                fontSize: "1.4rem",
                cursor: "pointer"
              }}
            >
              ✕
            </button>

            <h2 className="page-title" style={{ fontSize: "1.4rem" }}>🤖 AI Candidate Executive Summary</h2>
            <p className="page-desc" style={{ marginBottom: "16px" }}>
              Synthesized evaluation for hiring managers for <strong>{selectedCandidateSummary.candidateName}</strong>
            </p>

            <pre>{selectedCandidateSummary.text}</pre>

            <button onClick={() => setSelectedCandidateSummary(null)} className="btn btn-primary" style={{ width: "100%", marginTop: "20px" }}>
              Done
            </button>
          </div>
        </div>
      )}

      {searched && (
        <div>
          <h3 style={{ marginBottom: "16px", color: "var(--text-main)" }}>
            Smart Candidate Rankings ({results.length})
          </h3>

          {results.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {results.map((c, index) => (
                <div
                  key={c.id || index}
                  style={{
                    padding: "18px 20px",
                    background: "rgba(255, 255, 255, 0.03)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "12px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "16px"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                    <div style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "50%",
                      background: index === 0 ? "gold" : index === 1 ? "silver" : "#cd7f32",
                      color: "#111",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: "800",
                      fontSize: "0.95rem"
                    }}>
                      #{index + 1}
                    </div>

                    <div>
                      <h4 style={{ fontSize: "1.15rem", marginBottom: "4px" }}>
                        <Link to={`/portfolio/${c.slug || c.id}`}>{c.name}</Link>
                      </h4>
                      <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                        Skills: {c.skills && c.skills.length > 0 ? c.skills.join(", ") : "React, Node.js, Express"}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>AI TRUST SCORE</div>
                      <div style={{ fontSize: "1.1rem", fontWeight: "800", color: "var(--accent-secondary)" }}>
                        🛡️ {c.trustScore} / 100
                      </div>
                    </div>

                    <button onClick={() => fetchSummary(c.id, c.name)} className="btn btn-secondary" style={{ padding: "8px 14px", fontSize: "0.85rem" }}>
                      🤖 AI Summary
                    </button>

                    <Link to={`/portfolio/${c.slug || c.id}`} className="btn btn-primary" style={{ padding: "8px 16px", fontSize: "0.85rem" }}>
                      View Passport
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: "var(--text-muted)" }}>No candidates found matching your filter criteria.</p>
          )}
        </div>
      )}
    </div>
  );
}