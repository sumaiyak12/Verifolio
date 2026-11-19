import { Link, useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const token = localStorage.getItem("token");
  const rawUser = localStorage.getItem("user");
  const user = rawUser ? JSON.parse(rawUser) : null;
  const role = user?.role || localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const isActive = (path) => (location.pathname === path ? "nav-link active" : "nav-link");

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        <span style={{ fontSize: "1.6rem" }}>⚡</span> Verifolio
      </Link>

      <div className="nav-links" style={{ flexWrap: "wrap" }}>
        {user?.slug && (
          <Link to={`/portfolio/${user.slug}`} className={isActive(`/portfolio/${user.slug}`)}>
            Digital Passport
          </Link>
        )}
        <Link to="/profile-manager" className={isActive("/profile-manager")}>
          ⚙️ Profile Manager
        </Link>
        <Link to="/resume-sync" className={isActive("/resume-sync")}>
          Resume Sync
        </Link>
        <Link to="/ats-scanner" className={isActive("/ats-scanner")}>
          ATS Scanner
        </Link>
        <Link to="/skill-gap" className={isActive("/skill-gap")}>
          Skill Gap
        </Link>
        <Link to="/interview" className={isActive("/interview")}>
          Interview Prep
        </Link>
        <Link to="/resume-chat" className={isActive("/resume-chat")}>
          Resume Chat
        </Link>
        <Link to="/job-matching" className={isActive("/job-matching")}>
          Job Match
        </Link>
        <Link to="/analytics" className={isActive("/analytics")}>
          Analytics
        </Link>

        {role === "recruiter" && (
          <Link to="/recruiter" className={isActive("/recruiter")}>
            Recruiter Hub
          </Link>
        )}

        {token ? (
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span className="user-badge">{user?.name || "User"} ({role})</span>
            <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: "6px 14px", fontSize: "0.85rem" }}>
              Logout
            </button>
          </div>
        ) : (
          <div style={{ display: "flex", gap: "10px" }}>
            <Link to="/login" className="btn btn-secondary" style={{ padding: "8px 16px" }}>Sign In</Link>
            <Link to="/register" className="btn btn-primary" style={{ padding: "8px 16px" }}>Register</Link>
          </div>
        )}
      </div>
    </nav>
  );
}
