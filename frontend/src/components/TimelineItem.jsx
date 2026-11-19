const typeIcons = {
  leetcode: "🧩",
  hackathon: "🚀",
  internship: "💼",
  certification: "🎓",
  other: "⭐"
};

export default function TimelineItem({ item }) {
  const formatDate = (dateVal) => {
    if (!dateVal) return "Recently";
    const d = new Date(dateVal);
    if (isNaN(d.getTime())) return "Recently";
    return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <div className="timeline-item">
      <div className="timeline-icon">{typeIcons[item.type] || "⭐"}</div>
      <div>
        <strong style={{ color: "var(--text-main)", fontSize: "1.05rem" }}>{item.title}</strong>
        <div style={{ fontSize: "0.8rem", color: "var(--accent-secondary)", marginTop: "2px" }}>
          {formatDate(item.date)}
        </div>
        {item.description && (
          <p style={{ margin: "6px 0 0", color: "var(--text-muted)", fontSize: "0.9rem" }}>
            {item.description}
          </p>
        )}
      </div>
    </div>
  );
}
