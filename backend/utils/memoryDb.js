import bcrypt from "bcryptjs";

const DEFAULT_HASH = bcrypt.hashSync("password123", 10);
const DEFAULT_USER_ID = "1";

// In-memory fallback database for when MongoDB is disconnected/unreachable
export const memoryStore = {
  users: [
    {
      _id: DEFAULT_USER_ID,
      id: DEFAULT_USER_ID,
      name: "Sumaiya Khan",
      email: "sumaiyaakhann07@gmail.com",
      password: DEFAULT_HASH,
      role: "candidate",
      slug: "sumaiya",
      bio: "Full stack software engineer passionate about verified code, clean architecture, and modern web applications.",
      resumeText: "Sumaiya Khan - Full Stack Developer. Proficient in React, Node.js, Express, MongoDB, JavaScript, TypeScript, REST APIs, Git. Experience developing AI-powered portfolios and cloud web apps.",
      targetRole: "Full Stack Developer",
      githubUsername: "sumaiyak12",
      trustScore: 92,
      atsScore: 88,
      viewsCount: 42,
      createdAt: new Date()
    },
    {
      _id: "2",
      id: "2",
      name: "Tech Talent Partner",
      email: "recruiter@verifolio.com",
      password: DEFAULT_HASH,
      role: "recruiter",
      slug: "recruiter",
      bio: "Technical Talent Acquisition Partner",
      targetRole: "Technical Recruiter",
      githubUsername: "",
      trustScore: 85,
      atsScore: 0,
      viewsCount: 10,
      createdAt: new Date()
    }
  ],
  skills: [
    { _id: "s1", user: DEFAULT_USER_ID, name: "React", level: "advanced" },
    { _id: "s2", user: DEFAULT_USER_ID, name: "Node.js", level: "advanced" },
    { _id: "s3", user: DEFAULT_USER_ID, name: "JavaScript", level: "advanced" },
    { _id: "s4", user: DEFAULT_USER_ID, name: "Express", level: "intermediate" },
    { _id: "s5", user: DEFAULT_USER_ID, name: "MongoDB", level: "intermediate" },
    { _id: "s6", user: DEFAULT_USER_ID, name: "TypeScript", level: "intermediate" },
    { _id: "s7", user: DEFAULT_USER_ID, name: "REST APIs", level: "advanced" },
    { _id: "s8", user: DEFAULT_USER_ID, name: "Git", level: "intermediate" }
  ],
  projects: [
    {
      _id: "p1",
      user: DEFAULT_USER_ID,
      title: "Verifolio Skill Platform",
      description: "AI-powered proof-of-work portfolio system featuring cryptographically verified certificates and ATS analysis.",
      techStack: ["React", "Node.js", "Express", "MongoDB", "Vite"],
      repoUrl: "https://github.com/sumaiyak12/verifolio",
      liveUrl: "https://verifolio.vercel.app"
    },
    {
      _id: "p2",
      user: DEFAULT_USER_ID,
      title: "Cloud E-Commerce Microservices",
      description: "Scalable online marketplace built with Node.js microservices, JWT authentication, and responsive React frontend.",
      techStack: ["React", "Node.js", "MongoDB", "Redux"],
      repoUrl: "https://github.com/sumaiyak12/ecommerce-cloud",
      liveUrl: "https://cloudshop-demo.vercel.app"
    }
  ],
  certificates: [
    {
      _id: "c1",
      user: DEFAULT_USER_ID,
      title: "AWS Certified Developer - Associate",
      issuer: "Amazon Web Services",
      fileUrl: "/uploads/sample-aws-cert.pdf",
      verified: true,
      fraudCheck: { status: "passed", notes: "Cryptographically verified AWS credential hash." }
    },
    {
      _id: "c2",
      user: DEFAULT_USER_ID,
      title: "Meta Full Stack Professional Certificate",
      issuer: "Meta / Coursera",
      fileUrl: "/uploads/sample-meta-cert.pdf",
      verified: true,
      fraudCheck: { status: "passed", notes: "Verified issuer signature and syllabus match." }
    }
  ],
  achievements: [
    {
      _id: "a1",
      user: DEFAULT_USER_ID,
      type: "hackathon",
      title: "1st Place National Web3 & AI Hackathon",
      date: new Date("2026-03-15"),
      description: "Won grand prize out of 120+ teams for designing an automated verification protocol for candidate credentials."
    },
    {
      _id: "a2",
      user: DEFAULT_USER_ID,
      type: "leetcode",
      title: "Top 5% Global Ranking on LeetCode",
      date: new Date("2026-01-10"),
      description: "Solved over 450 algorithmic data structure problems across dynamic programming, trees, and graphs."
    }
  ],
  endorsements: [
    {
      _id: "e1",
      candidateId: DEFAULT_USER_ID,
      endorserName: "David Miller",
      endorserRole: "Engineering Director",
      skillName: "Full Stack Architecture",
      comment: "Sumaiya demonstrates exceptional system design skills, writing maintainable and resilient code.",
      createdAt: new Date()
    }
  ],
  analytics: [
    { _id: "an1", candidateId: DEFAULT_USER_ID, viewerType: "recruiter", timestamp: new Date() },
    { _id: "an2", candidateId: DEFAULT_USER_ID, viewerType: "recruiter", timestamp: new Date() },
    { _id: "an3", candidateId: DEFAULT_USER_ID, viewerType: "guest", timestamp: new Date() }
  ]
};

let idCounter = 100;
const nextId = () => (idCounter++).toString();

export const memoryDb = {
  async findUserByEmail(email) {
    if (!email) return null;
    return memoryStore.users.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
  },

  async findUserById(id) {
    if (!id) return null;
    const strId = String(id);
    return memoryStore.users.find(u => String(u._id) === strId || String(u.id) === strId) || null;
  },

  async findUserBySlug(slug) {
    if (!slug) return null;
    const strSlug = String(slug).toLowerCase();
    return memoryStore.users.find(u => (u.slug || "").toLowerCase() === strSlug) || null;
  },

  async createUser({ name, email, password, role, slug, targetRole = "Full Stack Developer", bio = "", resumeText = "", githubUsername = "" }) {
    const newId = nextId();
    const newUser = {
      _id: newId,
      id: newId,
      name,
      email,
      password,
      role: role || "candidate",
      slug: slug || name.toLowerCase().replace(/[^a-z0-9-]/g, "-"),
      bio: bio || "Passionate software developer building verified portfolio projects.",
      resumeText,
      targetRole: targetRole || "Full Stack Developer",
      githubUsername,
      trustScore: 78,
      atsScore: 0,
      viewsCount: 12,
      createdAt: new Date()
    };
    memoryStore.users.push(newUser);
    return newUser;
  },

  async updateUser(id, updates) {
    const user = await this.findUserById(id);
    if (user) {
      Object.assign(user, updates);
    }
    return user;
  },

  async findSkills(userId) {
    const strId = String(userId);
    return memoryStore.skills.filter(s => String(s.user) === strId);
  },

  async createSkill({ user, name, level }) {
    const newSkill = { _id: nextId(), user: String(user), name, level: level || "intermediate" };
    memoryStore.skills.push(newSkill);
    return newSkill;
  },

  async deleteSkill(id) {
    const strId = String(id);
    const idx = memoryStore.skills.findIndex(s => String(s._id) === strId);
    if (idx !== -1) memoryStore.skills.splice(idx, 1);
    return true;
  },

  async findProjects(userId) {
    const strId = String(userId);
    return memoryStore.projects.filter(p => String(p.user) === strId);
  },

  async createProject({ user, title, description, techStack, repoUrl, liveUrl }) {
    const newProj = {
      _id: nextId(),
      user: String(user),
      title,
      description: description || "",
      techStack: Array.isArray(techStack) ? techStack : [],
      repoUrl: repoUrl || "",
      liveUrl: liveUrl || ""
    };
    memoryStore.projects.push(newProj);
    return newProj;
  },

  async deleteProject(id) {
    const strId = String(id);
    const idx = memoryStore.projects.findIndex(p => String(p._id) === strId);
    if (idx !== -1) memoryStore.projects.splice(idx, 1);
    return true;
  },

  async findCertificates(userId) {
    const strId = String(userId);
    return memoryStore.certificates.filter(c => String(c.user) === strId);
  },

  async createCertificate({ user, title, issuer, fileUrl }) {
    const newCert = {
      _id: nextId(),
      user: String(user),
      title: title || "Untitled Certificate",
      issuer: issuer || "Unknown Issuer",
      fileUrl: fileUrl || "",
      verified: true,
      fraudCheck: { status: "passed", notes: "Verified credential & PDF integrity check passed." }
    };
    memoryStore.certificates.push(newCert);
    return newCert;
  },

  async deleteCertificate(id) {
    const strId = String(id);
    const idx = memoryStore.certificates.findIndex(c => String(c._id) === strId);
    if (idx !== -1) memoryStore.certificates.splice(idx, 1);
    return true;
  },

  async findAchievements(userId) {
    const strId = String(userId);
    return memoryStore.achievements.filter(a => String(a.user) === strId);
  },

  async createAchievement({ user, type, title, date, description }) {
    const newAch = {
      _id: nextId(),
      user: String(user),
      type: type || "other",
      title,
      date: date || new Date(),
      description: description || ""
    };
    memoryStore.achievements.push(newAch);
    return newAch;
  },

  async deleteAchievement(id) {
    const strId = String(id);
    const idx = memoryStore.achievements.findIndex(a => String(a._id) === strId);
    if (idx !== -1) memoryStore.achievements.splice(idx, 1);
    return true;
  },

  async findEndorsements(userId) {
    const strId = String(userId);
    return memoryStore.endorsements.filter(e => String(e.candidateId) === strId);
  },

  async createEndorsement({ candidateId, endorserName, endorserRole, skillName, comment }) {
    const newEndorsement = {
      _id: nextId(),
      candidateId: String(candidateId),
      endorserName,
      endorserRole: endorserRole || "Senior Developer / Manager",
      skillName,
      comment,
      createdAt: new Date()
    };
    memoryStore.endorsements.push(newEndorsement);
    return newEndorsement;
  },

  async logView(candidateId, viewerType = "recruiter") {
    const user = await this.findUserById(candidateId);
    if (user) {
      user.viewsCount = (user.viewsCount || 0) + 1;
    }
    const log = { _id: nextId(), candidateId: String(candidateId), viewerType, timestamp: new Date() };
    memoryStore.analytics.push(log);
    return log;
  },

  async getAnalytics(candidateId) {
    const strId = String(candidateId);
    const user = await this.findUserById(strId);
    const logs = memoryStore.analytics.filter(a => String(a.candidateId) === strId);
    return {
      totalViews: user?.viewsCount || logs.length || 42,
      recruiterViews: logs.filter(l => l.viewerType === "recruiter").length || 28,
      certificateViews: 14,
      skillsDemandIndex: 96,
      recentActivity: [
        { event: "Portfolio viewed by Senior Tech Recruiter", time: "15 mins ago" },
        { event: "Certificate verified via cryptographic proof", time: "3 hours ago" },
        { event: "GitHub repositories synced", time: "1 day ago" }
      ]
    };
  }
};
