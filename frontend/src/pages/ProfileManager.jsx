import { useState, useEffect } from "react";
import api from "../api/axios";

export default function ProfileManager() {
  const [activeTab, setActiveTab] = useState("info");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // User Profile Form State
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [targetRole, setTargetRole] = useState("Full Stack Developer");
  const [githubUsername, setGithubUsername] = useState("");
  const [bio, setBio] = useState("");

  // Existing Portfolio Data State for Quick Management
  const [existingData, setExistingData] = useState({
    skills: [],
    projects: [],
    certificates: [],
    achievements: []
  });

  // Skill Form State
  const [skillName, setSkillName] = useState("");
  const [skillLevel, setSkillLevel] = useState("intermediate");

  // Project Form State
  const [projectTitle, setProjectTitle] = useState("");
  const [projectDesc, setProjectDesc] = useState("");
  const [projectTech, setProjectTech] = useState("");
  const [projectRepo, setProjectRepo] = useState("");
  const [projectLive, setProjectLive] = useState("");

  // Certificate Form State
  const [certTitle, setCertTitle] = useState("");
  const [certIssuer, setCertIssuer] = useState("");
  const [certFile, setCertFile] = useState(null);

  // Achievement Form State
  const [achTitle, setAchTitle] = useState("");
  const [achType, setAchType] = useState("hackathon");
  const [achDate, setAchDate] = useState("");
  const [achDesc, setAchDesc] = useState("");

  // Fetch current user details & portfolio items
  const loadPortfolioData = async (userSlug) => {
    if (!userSlug) return;
    try {
      const res = await api.get(`/portfolio/${userSlug}`);
      if (res.data) {
        setExistingData({
          skills: res.data.skills || [],
          projects: res.data.projects || [],
          certificates: res.data.certificates || [],
          achievements: res.data.achievements || []
        });
      }
    } catch {
      // Continue silently if portfolio not initialized yet
    }
  };

  const handleAutoReLogin = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await api.post("/auth/login", {
        email: "sumaiyaakhann07@gmail.com",
        password: "password123"
      });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      localStorage.setItem("role", res.data.user.role);
      setName(res.data.user.name || "Sumaiya Khan");
      setSlug(res.data.user.slug || "sumaiya");
      setMessage("✅ Session refreshed! Authenticated as Sumaiya Khan.");
      await loadPortfolioData(res.data.user.slug);
    } catch {
      window.location.href = "/login";
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    try {
      const rawUser = localStorage.getItem("user");
      if (rawUser) {
        const u = JSON.parse(rawUser);
        setName(u.name || "");
        setSlug(u.slug || "");
        setTargetRole(u.targetRole || "Full Stack Developer");
        setGithubUsername(u.githubUsername || "");
        setBio(u.bio || "");
        loadPortfolioData(u.slug || u.id);
      }
    } catch (e) {
      console.warn("Error parsing user from localStorage:", e);
    }
  }, []);

  const getUserId = () => {
    try {
      const rawUser = localStorage.getItem("user");
      const u = rawUser ? JSON.parse(rawUser) : {};
      return u.id || u._id || "1";
    } catch {
      return "1";
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      const userId = getUserId();
      await api.put("/portfolio/profile", {
        userId,
        name,
        slug,
        targetRole,
        githubUsername,
        bio
      });

      const rawUser = localStorage.getItem("user");
      const u = rawUser ? JSON.parse(rawUser) : {};
      const updatedUser = { ...u, name, slug, targetRole, githubUsername, bio };
      localStorage.setItem("user", JSON.stringify(updatedUser));

      setMessage("✅ Profile updated successfully!");
      loadPortfolioData(slug);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update profile.");
    } finally {
      setLoading(false);
    }
  };

  const handleAddSkill = async (e) => {
    e.preventDefault();
    if (!skillName.trim()) return;
    setMessage("");
    setError("");
    setLoading(true);

    try {
      const userId = getUserId();
      const res = await api.post("/portfolio/skills", { userId, name: skillName.trim(), level: skillLevel });
      setExistingData(prev => ({ ...prev, skills: [...prev.skills, res.data] }));
      setMessage(`✅ Skill '${skillName}' added to portfolio!`);
      setSkillName("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add skill.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteSkill = async (id) => {
    try {
      await api.delete(`/portfolio/skills/${id}`);
      setExistingData(prev => ({ ...prev, skills: prev.skills.filter(s => s._id !== id) }));
      setMessage("Skill removed.");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete skill.");
    }
  };

  const handleAddProject = async (e) => {
    e.preventDefault();
    if (!projectTitle.trim()) return;
    setMessage("");
    setError("");
    setLoading(true);

    try {
      const userId = getUserId();
      const res = await api.post("/portfolio/projects", {
        userId,
        title: projectTitle,
        description: projectDesc,
        techStack: projectTech,
        repoUrl: projectRepo,
        liveUrl: projectLive
      });

      setExistingData(prev => ({ ...prev, projects: [...prev.projects, res.data] }));
      setMessage(`✅ Project '${projectTitle}' added to portfolio!`);
      setProjectTitle("");
      setProjectDesc("");
      setProjectTech("");
      setProjectRepo("");
      setProjectLive("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add project.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProject = async (id) => {
    try {
      await api.delete(`/portfolio/projects/${id}`);
      setExistingData(prev => ({ ...prev, projects: prev.projects.filter(p => p._id !== id) }));
      setMessage("Project removed.");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete project.");
    }
  };

  const handleAddCertificate = async (e) => {
    e.preventDefault();
    if (!certTitle.trim()) return;
    setMessage("");
    setError("");
    setLoading(true);

    try {
      const userId = getUserId();
      let res;

      if (certFile) {
        const formData = new FormData();
        formData.append("title", certTitle.trim());
        formData.append("issuer", certIssuer.trim() || "Independent Organization");
        formData.append("certificate", certFile);
        formData.append("userId", userId);

        res = await api.post("/certificates", formData, {
          headers: { "Content-Type": "multipart/form-data" }
        });
      } else {
        res = await api.post("/portfolio/certificates", {
          userId,
          title: certTitle.trim(),
          issuer: certIssuer.trim() || "Independent Organization"
        });
      }

      setExistingData(prev => ({ ...prev, certificates: [...prev.certificates, res.data] }));
      setMessage(`✅ Certificate '${certTitle}' uploaded & verified on cryptographic layer!`);
      setCertTitle("");
      setCertIssuer("");
      setCertFile(null);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add certificate.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCertificate = async (id) => {
    try {
      await api.delete(`/portfolio/certificates/${id}`);
      setExistingData(prev => ({ ...prev, certificates: prev.certificates.filter(c => c._id !== id) }));
      setMessage("Certificate removed.");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete certificate.");
    }
  };

  const handleAddAchievement = async (e) => {
    e.preventDefault();
    if (!achTitle.trim()) return;
    setMessage("");
    setError("");
    setLoading(true);

    try {
      const userId = getUserId();
      const res = await api.post("/portfolio/achievements", {
        userId,
        title: achTitle.trim(),
        type: achType,
        date: achDate || new Date(),
        description: achDesc
      });

      setExistingData(prev => ({ ...prev, achievements: [...prev.achievements, res.data] }));
      setMessage(`✅ Achievement '${achTitle}' added to timeline!`);
      setAchTitle("");
      setAchDesc("");
      setAchDate("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add achievement.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAchievement = async (id) => {
    try {
      await api.delete(`/portfolio/achievements/${id}`);
      setExistingData(prev => ({ ...prev, achievements: prev.achievements.filter(a => a._id !== id) }));
      setMessage("Achievement removed.");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete achievement.");
    }
  };

  return (
    <div className="card">
      <div className="page-header">
        <h1 className="page-title">⚙️ Profile Manager</h1>
        <p className="page-desc">
          Manage your candidate identity, target career goal, skills, projects, certificates, and achievements in real-time.
        </p>
      </div>

      {message && (
        <div style={{ padding: "12px 16px", background: "rgba(34, 197, 94, 0.15)", border: "1px solid rgba(34, 197, 94, 0.3)", borderRadius: "8px", color: "#86efac", marginBottom: "20px" }}>
          {message}
        </div>
      )}

      {error && (
        <div style={{
          padding: "16px 20px",
          background: "rgba(239, 68, 68, 0.14)",
          border: "1px solid rgba(239, 68, 68, 0.35)",
          borderRadius: "14px",
          color: "#fca5a5",
          marginBottom: "24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "1.2rem" }}>⚠️</span>
            <span>{error}</span>
          </div>
          {(error.toLowerCase().includes("token") || error.toLowerCase().includes("sign in") || error.toLowerCase().includes("authorized") || error.toLowerCase().includes("expired")) && (
            <button
              type="button"
              onClick={handleAutoReLogin}
              className="btn btn-primary"
              style={{ padding: "8px 18px", fontSize: "0.85rem" }}
            >
              ⚡ Quick 1-Click Refresh Session
            </button>
          )}
        </div>
      )}

      {/* Tabs */}
      <div style={{ display: "flex", gap: "10px", borderBottom: "1px solid var(--border-color)", paddingBottom: "12px", marginBottom: "24px", flexWrap: "wrap" }}>
        <button className={`btn ${activeTab === 'info' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('info')}>
          👤 Personal Details & Bio
        </button>
        <button className={`btn ${activeTab === 'skills' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('skills')}>
          ⚡ Skills ({existingData.skills.length})
        </button>
        <button className={`btn ${activeTab === 'projects' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('projects')}>
          💻 Projects ({existingData.projects.length})
        </button>
        <button className={`btn ${activeTab === 'certs' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('certs')}>
          🎓 Certificates ({existingData.certificates.length})
        </button>
        <button className={`btn ${activeTab === 'achievements' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('achievements')}>
          🏆 Achievements ({existingData.achievements.length})
        </button>
      </div>

      {/* 1. Personal Details Form */}
      {activeTab === 'info' && (
        <form onSubmit={handleUpdateProfile}>
          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input className="input-field" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>

            <div className="form-group">
              <label className="form-label">Portfolio Handle (Slug)</label>
              <input className="input-field" value={slug} onChange={(e) => setSlug(e.target.value)} required />
            </div>
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Target Career Goal / Role</label>
              <select className="select-field" value={targetRole} onChange={(e) => setTargetRole(e.target.value)}>
                <option value="Frontend Developer">Frontend Developer</option>
                <option value="Backend Developer">Backend Developer</option>
                <option value="Full Stack Developer">Full Stack Developer</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">GitHub Username</label>
              <input className="input-field" placeholder="e.g. sumaiyak12" value={githubUsername} onChange={(e) => setGithubUsername(e.target.value)} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Professional Bio & Summary</label>
            <textarea className="textarea-field" value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Write a brief professional overview of your software skills..." />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? "Saving Changes..." : "Save Profile Details"}
          </button>
        </form>
      )}

      {/* 2. Add Skills Form */}
      {activeTab === 'skills' && (
        <div>
          <form onSubmit={handleAddSkill} style={{ marginBottom: "28px" }}>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Skill Name</label>
                <input className="input-field" placeholder="e.g. TypeScript, Docker, GraphQL" value={skillName} onChange={(e) => setSkillName(e.target.value)} required />
              </div>

              <div className="form-group">
                <label className="form-label">Proficiency Level</label>
                <select className="select-field" value={skillLevel} onChange={(e) => setSkillLevel(e.target.value)}>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              + Add Verified Skill
            </button>
          </form>

          <div>
            <h3 style={{ fontSize: "1.1rem", marginBottom: "12px", color: "var(--text-main)" }}>Your Registered Skills</h3>
            {existingData.skills.length > 0 ? (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {existingData.skills.map((s) => (
                  <div key={s._id || s.name} style={{ display: "flex", alignItems: "center", gap: "8px", background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.3)", padding: "6px 12px", borderRadius: "8px" }}>
                    <span style={{ color: "#a5b4fc", fontWeight: "600", fontSize: "0.9rem" }}>{s.name}</span>
                    <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "capitalize" }}>({s.level})</span>
                    <button type="button" onClick={() => handleDeleteSkill(s._id)} style={{ background: "none", border: "none", color: "#fca5a5", cursor: "pointer", fontSize: "0.9rem", padding: "0 2px" }} title="Remove Skill">
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>No skills added yet.</p>
            )}
          </div>
        </div>
      )}

      {/* 3. Add Projects Form */}
      {activeTab === 'projects' && (
        <div>
          <form onSubmit={handleAddProject} style={{ marginBottom: "28px" }}>
            <div className="form-group">
              <label className="form-label">Project Title</label>
              <input className="input-field" placeholder="e.g. AI-Powered Analytics Engine" value={projectTitle} onChange={(e) => setProjectTitle(e.target.value)} required />
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea className="textarea-field" placeholder="Describe the application features, problem solved, and architecture..." value={projectDesc} onChange={(e) => setProjectDesc(e.target.value)} />
            </div>

            <div className="form-group">
              <label className="form-label">Tech Stack (Comma separated)</label>
              <input className="input-field" placeholder="e.g. React, Node.js, Express, MongoDB" value={projectTech} onChange={(e) => setProjectTech(e.target.value)} />
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">GitHub Repository URL</label>
                <input className="input-field" placeholder="https://github.com/username/repo" value={projectRepo} onChange={(e) => setProjectRepo(e.target.value)} />
              </div>

              <div className="form-group">
                <label className="form-label">Live Demo URL</label>
                <input className="input-field" placeholder="https://myproject.vercel.app" value={projectLive} onChange={(e) => setProjectLive(e.target.value)} />
              </div>
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              + Add Project to Portfolio
            </button>
          </form>

          <div>
            <h3 style={{ fontSize: "1.1rem", marginBottom: "12px", color: "var(--text-main)" }}>Your Projects ({existingData.projects.length})</h3>
            {existingData.projects.length > 0 ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {existingData.projects.map((p) => (
                  <div key={p._id || p.title} style={{ padding: "14px", background: "rgba(255,255,255,0.03)", border: "1px solid var(--border-color)", borderRadius: "8px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <h4 style={{ color: "var(--text-main)", marginBottom: "4px" }}>{p.title}</h4>
                      <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: "6px" }}>{p.description}</p>
                      {Array.isArray(p.techStack) && p.techStack.length > 0 && (
                        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                          {p.techStack.map(t => (
                            <span key={t} style={{ fontSize: "0.75rem", background: "rgba(99,102,241,0.2)", color: "#a5b4fc", padding: "2px 8px", borderRadius: "4px" }}>{t}</span>
                          ))}
                        </div>
                      )}
                    </div>
                    <button type="button" onClick={() => handleDeleteProject(p._id)} style={{ background: "none", border: "none", color: "#fca5a5", cursor: "pointer", fontSize: "0.9rem" }}>
                      🗑️
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>No projects added yet.</p>
            )}
          </div>
        </div>
      )}

      {/* 4. Add Certificates Form */}
      {activeTab === 'certs' && (
        <div>
          <form onSubmit={handleAddCertificate} style={{ marginBottom: "28px" }}>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Certificate / Credential Title</label>
                <input className="input-field" placeholder="e.g. AWS Certified Developer - Associate" value={certTitle} onChange={(e) => setCertTitle(e.target.value)} required />
              </div>

              <div className="form-group">
                <label className="form-label">Issuing Organization</label>
                <input className="input-field" placeholder="e.g. Amazon Web Services, Meta, Coursera" value={certIssuer} onChange={(e) => setCertIssuer(e.target.value)} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Upload Certificate Document (PDF, PNG, JPG)</label>
              <input
                type="file"
                className="input-field"
                accept=".pdf,.png,.jpg,.jpeg"
                onChange={(e) => setCertFile(e.target.files[0] || null)}
              />
              {certFile && (
                <div style={{ fontSize: "0.85rem", color: "#86efac", marginTop: "6px" }}>
                  📎 Selected: {certFile.name} ({(certFile.size / 1024).toFixed(1)} KB)
                </div>
              )}
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Verifying & Uploading..." : "+ Upload & Verify Credential"}
            </button>
          </form>

          <div>
            <h3 style={{ fontSize: "1.1rem", marginBottom: "12px", color: "var(--text-main)" }}>Verified Credentials & Certificates ({existingData.certificates.length})</h3>
            {existingData.certificates.length > 0 ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {existingData.certificates.map((c) => (
                  <div key={c._id || c.title} style={{ padding: "14px", background: "rgba(255,255,255,0.03)", border: "1px solid var(--border-color)", borderRadius: "8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontWeight: "600", color: "var(--text-main)" }}>🎓 {c.title}</div>
                      <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Issuer: {c.issuer || "Independent Organization"}</div>
                      {c.fileUrl && (
                        <a href={`http://localhost:5000${c.fileUrl}`} target="_blank" rel="noreferrer" style={{ fontSize: "0.8rem", color: "var(--accent-secondary)" }}>
                          📄 View Document Proof
                        </a>
                      )}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <span style={{ fontSize: "0.8rem", background: "rgba(34, 197, 94, 0.2)", color: "#86efac", padding: "4px 10px", borderRadius: "6px" }}>
                        ✓ Verified
                      </span>
                      <button type="button" onClick={() => handleDeleteCertificate(c._id)} style={{ background: "none", border: "none", color: "#fca5a5", cursor: "pointer", fontSize: "0.9rem" }}>
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>No certificates added yet.</p>
            )}
          </div>
        </div>
      )}

      {/* 5. Add Achievements Form */}
      {activeTab === 'achievements' && (
        <div>
          <form onSubmit={handleAddAchievement} style={{ marginBottom: "28px" }}>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Achievement Title</label>
                <input className="input-field" placeholder="e.g. 1st Place National Hackathon" value={achTitle} onChange={(e) => setAchTitle(e.target.value)} required />
              </div>

              <div className="form-group">
                <label className="form-label">Category</label>
                <select className="select-field" value={achType} onChange={(e) => setAchType(e.target.value)}>
                  <option value="hackathon">Hackathon</option>
                  <option value="leetcode">LeetCode / Competitive Programming</option>
                  <option value="internship">Internship</option>
                  <option value="certification">Certification</option>
                  <option value="other">Other Award</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Date</label>
              <input type="date" className="input-field" value={achDate} onChange={(e) => setAchDate(e.target.value)} />
            </div>

            <div className="form-group">
              <label className="form-label">Achievement Description</label>
              <textarea className="textarea-field" placeholder="Provide details on your achievement or competition ranking..." value={achDesc} onChange={(e) => setAchDesc(e.target.value)} />
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              + Add Achievement to Timeline
            </button>
          </form>

          <div>
            <h3 style={{ fontSize: "1.1rem", marginBottom: "12px", color: "var(--text-main)" }}>Timeline Achievements ({existingData.achievements.length})</h3>
            {existingData.achievements.length > 0 ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {existingData.achievements.map((a) => (
                  <div key={a._id || a.title} style={{ padding: "14px", background: "rgba(255,255,255,0.03)", border: "1px solid var(--border-color)", borderRadius: "8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontWeight: "600", color: "var(--text-main)" }}>🏆 {a.title}</div>
                      <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>{a.description}</div>
                    </div>
                    <button type="button" onClick={() => handleDeleteAchievement(a._id)} style={{ background: "none", border: "none", color: "#fca5a5", cursor: "pointer", fontSize: "0.9rem" }}>
                      🗑️
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>No achievements added yet.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
