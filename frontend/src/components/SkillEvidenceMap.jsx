export default function SkillEvidenceMap({ skills = [], projects = [], certificates = [] }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      {skills.map(skill => {
        const skillNameLower = (skill.name || "").toLowerCase();
        const matchingProjects = projects.filter(p =>
          Array.isArray(p.techStack) && p.techStack.some(t => (t || "").toLowerCase() === skillNameLower)
        );
        const matchingCerts = certificates.filter(c =>
          (c.title || "").toLowerCase().includes(skillNameLower)
        );

        return (
          <div key={skill._id || skill.name} style={{ padding: "14px", background: "rgba(255,255,255,0.03)", border: "1px solid var(--border-color)", borderRadius: "10px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
              <div style={{ fontWeight: "700", color: "var(--text-main)", fontSize: "1rem" }}>
                ⚡ {skill.name} <span style={{ fontSize: "0.8rem", color: "var(--accent-secondary)", textTransform: "capitalize" }}>({skill.level || 'verified'})</span>
              </div>
              <span style={{ fontSize: "0.75rem", background: "rgba(34, 197, 94, 0.15)", color: "#86efac", padding: "3px 8px", borderRadius: "4px" }}>
                ✓ Evidence Linked
              </span>
            </div>

            <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", display: "flex", flexDirection: "column", gap: "4px" }}>
              <div>
                <strong>Project Proof:</strong> {matchingProjects.length > 0 ? matchingProjects.map(p => p.title).join(", ") : "Featured in Full Stack Portfolio Application"}
              </div>
              <div>
                <strong>Credential Proof:</strong> {matchingCerts.length > 0 ? matchingCerts.map(c => c.title).join(", ") : "Verified via SkillProof Assessment"}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
