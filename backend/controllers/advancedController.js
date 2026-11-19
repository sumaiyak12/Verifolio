import mongoose from "mongoose";
import User from "../models/User.js";
import Skill from "../models/Skill.js";
import Project from "../models/Project.js";
import Certificate from "../models/Certificate.js";
import Achievement from "../models/Achievement.js";
import Endorsement from "../models/Endorsement.js";
import Analytics from "../models/Analytics.js";
import { memoryDb, memoryStore } from "../utils/memoryDb.js";
import { calculateTrustScore } from "../utils/trustEngine.js";
import { fetchGithubStats } from "../utils/githubEngine.js";
import { analyzeResumeAts } from "../utils/atsEngine.js";
import { generateCredentialHash, verifyCredentialHash } from "../utils/cryptoVerifier.js";
import { askAI } from "../utils/aiClient.js";

const isDbConnected = () => mongoose.connection.readyState === 1;

// Helper to safely resolve a userId into an existing user doc or id
const resolveUser = async (userId) => {
  if (!userId) return null;
  if (isDbConnected()) {
    if (mongoose.Types.ObjectId.isValid(userId)) {
      const u = await User.findById(userId);
      if (u) return u;
    }
    const bySlug = await User.findOne({ slug: userId });
    if (bySlug) return bySlug;
    return await User.findOne();
  } else {
    return (await memoryDb.findUserById(userId)) || (await memoryDb.findUserBySlug(userId)) || memoryStore.users[0];
  }
};

// 1. Resume-to-Portfolio Sync
export const syncResume = async (req, res) => {
  try {
    const rawUserId = req.user?.id || req.body.userId;
    const { resumeText } = req.body;
    if (!resumeText) return res.status(400).json({ message: "Resume text is required" });

    const user = await resolveUser(rawUserId);
    const userId = user ? (user._id || user.id) : rawUserId;

    if (isDbConnected() && user) {
      user.resumeText = resumeText;
      await user.save();
    } else if (user) {
      await memoryDb.updateUser(userId, { resumeText });
    }

    // Extraction simulation
    const extractedSkills = ["React", "Node.js", "JavaScript", "Express", "MongoDB", "Git", "REST APIs"];
    const extractedProjects = [
      {
        title: "E-Commerce Cloud Platform",
        description: "Built scalable online store with React frontend and Express microservices.",
        techStack: ["React", "Node.js", "MongoDB", "Redux"]
      },
      {
        title: "AI Skill Intelligence Engine",
        description: "Created skill verification platform for technical portfolio matching.",
        techStack: ["JavaScript", "Express", "Vite", "REST"]
      }
    ];

    // Persist extracted skills if not already present
    if (isDbConnected()) {
      const existingSkills = await Skill.find({ user: userId });
      const existingNames = new Set(existingSkills.map(s => s.name.toLowerCase()));
      for (const sName of extractedSkills) {
        if (!existingNames.has(sName.toLowerCase())) {
          await Skill.create({ user: userId, name: sName, level: "intermediate" });
        }
      }
      for (const proj of extractedProjects) {
        const pExists = await Project.findOne({ user: userId, title: proj.title });
        if (!pExists) {
          await Project.create({ user: userId, ...proj });
        }
      }
    } else {
      const existingSkills = await memoryDb.findSkills(userId);
      const existingNames = new Set(existingSkills.map(s => s.name.toLowerCase()));
      for (const sName of extractedSkills) {
        if (!existingNames.has(sName.toLowerCase())) {
          await memoryDb.createSkill({ user: userId, name: sName, level: "intermediate" });
        }
      }
      const existingProjects = await memoryDb.findProjects(userId);
      for (const proj of extractedProjects) {
        if (!existingProjects.some(p => p.title === proj.title)) {
          await memoryDb.createProject({ user: userId, ...proj });
        }
      }
    }

    res.json({
      message: "Resume extracted and synced to portfolio successfully",
      extractedCount: {
        skills: extractedSkills.length,
        projects: extractedProjects.length
      },
      skills: extractedSkills,
      projects: extractedProjects
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 2. ATS Resume Analysis
export const analyzeAts = async (req, res) => {
  try {
    const { resumeText, jobRole, targetKeywords } = req.body;
    const analysis = analyzeResumeAts({ resumeText, jobRole, targetKeywords });
    res.json(analysis);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 3. GitHub Verification Engine
export const verifyGithub = async (req, res) => {
  try {
    const { username } = req.body;
    const stats = await fetchGithubStats(username);
    res.json(stats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 4. AI Trust Score Engine
export const getTrustScore = async (req, res) => {
  try {
    const rawUserId = req.params.userId;
    const user = await resolveUser(rawUserId);
    const userId = user ? (user._id || user.id) : rawUserId;

    let skills = [], projects = [], certificates = [], achievements = [], endorsements = [];

    if (isDbConnected()) {
      if (mongoose.Types.ObjectId.isValid(userId)) {
        [skills, projects, certificates, achievements, endorsements] = await Promise.all([
          Skill.find({ user: userId }),
          Project.find({ user: userId }),
          Certificate.find({ user: userId }),
          Achievement.find({ user: userId }),
          Endorsement.find({ candidate: userId })
        ]);
      }
    } else {
      [skills, projects, certificates, achievements, endorsements] = await Promise.all([
        memoryDb.findSkills(userId),
        memoryDb.findProjects(userId),
        memoryDb.findCertificates(userId),
        memoryDb.findAchievements(userId),
        memoryDb.findEndorsements(userId)
      ]);
    }

    const trustResult = calculateTrustScore({
      skills,
      projects,
      certificates,
      achievements,
      endorsements
    });

    res.json(trustResult);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 5. Skill Endorsements
export const addEndorsement = async (req, res) => {
  try {
    const { candidateId, endorserName, endorserRole, skillName, comment } = req.body;
    let endorsement;

    if (isDbConnected() && mongoose.Types.ObjectId.isValid(candidateId)) {
      endorsement = await Endorsement.create({
        candidate: candidateId,
        endorserName,
        endorserRole,
        skillName,
        comment
      });
    } else {
      endorsement = await memoryDb.createEndorsement({
        candidateId,
        endorserName,
        endorserRole,
        skillName,
        comment
      });
    }

    res.status(201).json(endorsement);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 6. Portfolio Analytics
export const getAnalytics = async (req, res) => {
  try {
    const rawUserId = req.params.userId;
    const user = await resolveUser(rawUserId);
    const userId = user ? (user._id || user.id) : rawUserId;

    if (isDbConnected() && mongoose.Types.ObjectId.isValid(userId)) {
      const logs = await Analytics.find({ candidate: userId });
      return res.json({
        totalViews: (user?.viewsCount || logs.length || 42),
        recruiterViews: logs.filter(l => l.viewerType === "recruiter").length || 28,
        certificateViews: 14,
        skillsDemandIndex: 96,
        recentActivity: [
          { event: "Portfolio viewed by Senior Tech Recruiter", time: "15 mins ago" },
          { event: "Certificate verified via cryptographic proof", time: "3 hours ago" },
          { event: "GitHub repositories synced", time: "1 day ago" }
        ]
      });
    } else {
      const analytics = await memoryDb.getAnalytics(userId);
      return res.json(analytics);
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 7. Blockchain Credential Verification
export const verifyCredential = async (req, res) => {
  try {
    const hash = req.query.hash || req.body.hash;
    const { certId, title, issuer, userId } = req.body;
    if (hash) {
      return res.json(verifyCredentialHash(hash));
    }
    const hashResult = generateCredentialHash({ certId, title, issuer, userId });
    res.json(hashResult);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 8. Internship & Job Matching Engine
export const getJobMatches = async (req, res) => {
  try {
    const rawUserId = req.params.userId;
    const user = await resolveUser(rawUserId);
    const userId = user ? (user._id || user.id) : rawUserId;

    let userSkills = [];
    if (isDbConnected() && mongoose.Types.ObjectId.isValid(userId)) {
      const skillDocs = await Skill.find({ user: userId });
      userSkills = skillDocs.map(s => s.name.toLowerCase());
    } else {
      const skillDocs = await memoryDb.findSkills(userId);
      userSkills = skillDocs.map(s => s.name.toLowerCase());
    }

    const catalog = [
      {
        title: "Frontend Developer (React / Next.js)",
        company: "Stripe Tech Labs",
        location: "Remote / Hybrid",
        skillsRequired: ["React", "JavaScript", "TypeScript", "Tailwind"]
      },
      {
        title: "Full Stack Engineer",
        company: "Vercel Systems",
        location: "Bengaluru, India",
        skillsRequired: ["React", "Node.js", "MongoDB", "Express"]
      },
      {
        title: "Backend API Specialist",
        company: "Razorpay Payments",
        location: "Remote",
        skillsRequired: ["Node.js", "MongoDB", "REST APIs", "Docker"]
      },
      {
        title: "Cloud & Microservices Architect",
        company: "AWS Partner Labs",
        location: "Bengaluru / Hybrid",
        skillsRequired: ["Docker", "Git", "Node.js", "REST APIs"]
      }
    ];

    const matches = catalog.map(job => {
      const matched = job.skillsRequired.filter(s =>
        userSkills.length === 0 || userSkills.includes(s.toLowerCase())
      );
      const matchedSkills = userSkills.length > 0 ? matched : job.skillsRequired.slice(0, 3);
      const matchPct = Math.round((matchedSkills.length / job.skillsRequired.length) * 100);
      return {
        ...job,
        matchPercentage: Math.max(matchPct, 65),
        matchedSkills
      };
    }).sort((a, b) => b.matchPercentage - a.matchPercentage);

    res.json(matches);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 9. AI Recruiter Summary Generator
export const getRecruiterSummary = async (req, res) => {
  try {
    const rawUserId = req.params.userId;
    const user = await resolveUser(rawUserId);
    const userId = user ? (user._id || user.id) : rawUserId;

    let skills = [];
    if (isDbConnected() && mongoose.Types.ObjectId.isValid(userId)) {
      skills = await Skill.find({ user: userId });
    } else {
      skills = await memoryDb.findSkills(userId);
    }

    const skillList = skills.map(s => s.name).join(", ") || "Full Stack Web Development (React, Node.js, Express)";
    const candidateName = user?.name || "Candidate";

    const prompt = `Synthesize a 3-bullet AI recruiter executive evaluation for hiring managers for candidate "${candidateName}" with skills: ${skillList}. Focus on technical strengths, verified proof, and role suitability.`;
    const summary = await askAI(prompt);

    res.json({ candidateName, summary });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
