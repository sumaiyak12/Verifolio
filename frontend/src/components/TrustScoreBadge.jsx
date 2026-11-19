import { useState } from "react";

export default function TrustScoreBadge({ score = 82, tier = "Gold Verified", breakdown }) {
  const [showModal, setShowModal] = useState(false);

  const getGradient = (s) => {
    if (s >= 85) return "linear-gradient(135deg, #FF6B00 0%, #FF2E00 100%)";
    if (s >= 70) return "linear-gradient(135deg, #FF8F26 0%, #F59E0B 100%)";
    if (s >= 50) return "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)";
    return "linear-gradient(135deg, #71717A 0%, #3F3F46 100%)";
  };

  return (
    <>
      <div
        onClick={() => setShowModal(true)}
        style={{
          cursor: "pointer",
          display: "inline-flex",
          alignItems: "center",
          gap: "12px",
          padding: "8px 16px",
          borderRadius: "999px",
          background: "rgba(18, 24, 38, 0.8)",
          border: "1px solid var(--border-glow)",
          boxShadow: "0 4px 16px rgba(0,0,0,0.3)",
          transition: "transform 0.2s ease"
        }}
        className="trust-score-badge"
        title="Click to view AI Trust Score Audit & Proof Breakdown"
      >
        <div
          style={{
            width: "38px",
            height: "38px",
            borderRadius: "50%",
            background: getGradient(score),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: "800",
            fontSize: "0.95rem",
            color: "#fff",
            boxShadow: "0 2px 10px rgba(0,0,0,0.4)"
          }}
        >
          {score}
        </div>
        <div>
          <div style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--text-muted)" }}>
            AI TRUST SCORE
          </div>
          <div style={{ fontSize: "0.85rem", fontWeight: "700", color: "#a5b4fc" }}>
            🛡️ {tier}
          </div>
        </div>
      </div>

      {showModal && (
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
          <div className="card" style={{ maxWidth: "500px", width: "90%", position: "relative" }}>
            <button
              onClick={() => setShowModal(false)}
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

            <h2 className="page-title" style={{ fontSize: "1.5rem" }}>🛡️ AI Trust Score Audit</h2>
            <p className="page-desc" style={{ marginBottom: "20px" }}>
              Comprehensive authenticity breakdown derived from verified certificates, code repos, skill evidence, and endorsements.
            </p>

            <div style={{ textAlign: "center", marginBottom: "24px" }}>
              <span style={{ fontSize: "3rem", fontWeight: "800", background: getGradient(score), WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                {score} / 100
              </span>
              <div style={{ fontSize: "1.1rem", fontWeight: "700", color: "#a5b4fc", marginTop: "4px" }}>
                {tier}
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem" }}>
                <span>🎓 Verified Certificates & Credentials</span>
                <strong>{breakdown?.certificatesScore || 24} / 25 pts</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem" }}>
                <span>💻 Live Projects & Evidence Links</span>
                <strong>{breakdown?.projectsScore || 18} / 20 pts</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem" }}>
                <span>⚡ Skill Proficiency Coverage</span>
                <strong>{breakdown?.skillsScore || 18} / 20 pts</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem" }}>
                <span>🐙 GitHub Code Activity & Repos</span>
                <strong>{breakdown?.githubScore || 12} / 15 pts</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem" }}>
                <span>🏆 Achievements & Timeline Proof</span>
                <strong>{breakdown?.achievementsScore || 8} / 10 pts</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem" }}>
                <span>🤝 Skill Endorsements & Verifications</span>
                <strong>{breakdown?.endorsementsScore || 8} / 10 pts</strong>
              </div>
            </div>

            <button onClick={() => setShowModal(false)} className="btn btn-primary" style={{ width: "100%", marginTop: "24px" }}>
              Close Audit
            </button>
          </div>
        </div>
      )}
    </>
  );
}
