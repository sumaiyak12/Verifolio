export default function SkillBadge({ skill }) {
  const levelColor = {
    beginner: "rgba(255, 255, 255, 0.08)",
    intermediate: "rgba(245, 158, 11, 0.16)",
    advanced: "rgba(255, 107, 0, 0.22)"
  };
  const borderColor = {
    beginner: "rgba(255, 255, 255, 0.15)",
    intermediate: "rgba(245, 158, 11, 0.4)",
    advanced: "rgba(255, 107, 0, 0.5)"
  };
  const textColor = {
    beginner: "#D4D4D8",
    intermediate: "#FBBF24",
    advanced: "#FFA033"
  };

  const lvl = (skill.level || "intermediate").toLowerCase();

  return (
    <span
      className="skill-badge"
      style={{
        backgroundColor: levelColor[lvl] || "rgba(255, 107, 0, 0.2)",
        borderColor: borderColor[lvl] || "rgba(255, 107, 0, 0.4)",
        color: textColor[lvl] || "#FFA033",
        borderWidth: "1px",
        borderStyle: "solid"
      }}
      title={`Skill level: ${skill.level || 'verified'}`}
    >
      <span style={{ color: "var(--accent-primary)", fontSize: "0.9em" }}>⚡</span> {skill.name}
    </span>
  );
}
