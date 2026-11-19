import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import api from "../api/axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get("expired")) {
      setError("Your session has expired. Please sign in again below.");
    }
  }, [location]);

  const handleLogin = async (e, customEmail = null, customPassword = null) => {
    if (e) e.preventDefault();
    setError("");
    setLoading(true);

    const loginEmail = customEmail || email;
    const loginPass = customPassword || password;

    try {
      const res = await api.post("/auth/login", { email: loginEmail, password: loginPass });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      localStorage.setItem("role", res.data.user.role);

      if (res.data.user.role === "recruiter") {
        navigate("/recruiter");
      } else if (res.data.user.slug) {
        navigate(`/portfolio/${res.data.user.slug}`);
      } else {
        navigate("/profile-manager");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = (demoEmail, demoPassword) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    handleLogin(null, demoEmail, demoPassword);
  };

  return (
    <div style={{ maxWidth: "480px", margin: "40px auto" }} className="card">
      <div style={{ textAlign: "center", marginBottom: "28px" }}>
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: "56px",
          height: "56px",
          borderRadius: "50%",
          background: "rgba(255, 107, 0, 0.15)",
          border: "1px solid rgba(255, 107, 0, 0.35)",
          color: "var(--accent-primary)",
          fontSize: "1.8rem",
          marginBottom: "16px",
          boxShadow: "0 0 25px rgba(255, 107, 0, 0.3)"
        }}>
          ⚡
        </div>
        <h2 className="page-title" style={{ fontSize: "1.9rem" }}>Welcome Back</h2>
        <p className="page-desc">Sign in to your verified developer identity passport</p>
      </div>

      {error && (
        <div style={{
          padding: "14px 18px",
          background: "rgba(239, 68, 68, 0.12)",
          border: "1px solid rgba(239, 68, 68, 0.35)",
          borderRadius: "12px",
          color: "#fca5a5",
          marginBottom: "20px",
          fontSize: "0.95rem"
        }}>
          ⚠️ {error}
        </div>
      )}

      {/* Quick 1-Click Demo Login Bar */}
      <div style={{
        padding: "16px",
        background: "rgba(255, 107, 0, 0.08)",
        border: "1px solid rgba(255, 107, 0, 0.25)",
        borderRadius: "14px",
        marginBottom: "24px",
        textAlign: "center"
      }}>
        <div style={{ fontSize: "0.85rem", color: "var(--accent-secondary)", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "10px" }}>
          🚀 Quick 1-Click Demo Sign In
        </div>
        <div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
          <button
            type="button"
            className="btn btn-primary"
            style={{ padding: "8px 16px", fontSize: "0.85rem" }}
            onClick={() => quickLogin("sumaiyaakhann07@gmail.com", "password123")}
            disabled={loading}
          >
            👤 Candidate (Sumaiya)
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ padding: "8px 16px", fontSize: "0.85rem" }}
            onClick={() => quickLogin("recruiter@verifolio.com", "password123")}
            disabled={loading}
          >
            👔 Recruiter Hub
          </button>
        </div>
      </div>

      <form onSubmit={(e) => handleLogin(e)}>
        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input
            type="email"
            className="input-field"
            placeholder="sumaiyaakhann07@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="input-field"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: "100%", marginTop: "12px", padding: "14px" }} disabled={loading}>
          {loading ? "Authenticating..." : "Sign In to Verifolio →"}
        </button>
      </form>

      <p style={{ textAlign: "center", marginTop: "24px", color: "var(--text-muted)", fontSize: "0.95rem" }}>
        Don't have an account? <Link to="/register" style={{ color: "var(--accent-primary)", fontWeight: "600" }}>Create Candidate Account</Link>
      </p>
    </div>
  );
}
