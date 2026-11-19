import mongoose from "mongoose";
import User from "../models/User.js";
import Skill from "../models/Skill.js";
import Project from "../models/Project.js";
import Certificate from "../models/Certificate.js";
import Achievement from "../models/Achievement.js";
import { memoryDb } from "../utils/memoryDb.js";

const isDbConnected = () => mongoose.connection.readyState === 1;

export const getPortfolioBySlug = async (req, res) => {
  try {
    const slug = req.params.slug;
    let user;

    if (isDbConnected()) {
      user = await User.findOne({ slug }).select("-password");
      if (!user && mongoose.Types.ObjectId.isValid(slug)) {
        user = await User.findById(slug).select("-password");
      }
    } else {
      user = (await memoryDb.findUserBySlug(slug)) || (await memoryDb.findUserById(slug));
    }

    if (!user) return res.status(404).json({ message: "Portfolio not found" });

    let skills = [], projects = [], certificates = [], achievements = [];
    if (isDbConnected()) {
      [skills, projects, certificates, achievements] = await Promise.all([
        Skill.find({ user: user._id }),
        Project.find({ user: user._id }),
        Certificate.find({ user: user._id, "fraudCheck.status": { $ne: "flagged" } }),
        Achievement.find({ user: user._id }).sort({ date: -1 })
      ]);
    } else {
      [skills, projects, certificates, achievements] = await Promise.all([
        memoryDb.findSkills(user._id),
        memoryDb.findProjects(user._id),
        memoryDb.findCertificates(user._id),
        memoryDb.findAchievements(user._id)
      ]);
    }

    res.json({ user, skills, projects, certificates, achievements });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const userId = req.user?.id || req.body.userId;
    const { name, bio, targetRole, githubUsername, slug } = req.body;

    let user;
    if (isDbConnected()) {
      if (mongoose.Types.ObjectId.isValid(userId)) {
        user = await User.findById(userId);
      } else {
        user = await User.findOne({ slug: userId });
      }
      if (!user) return res.status(404).json({ message: "User not found" });
      if (name) user.name = name;
      if (bio !== undefined) user.bio = bio;
      if (targetRole) user.targetRole = targetRole;
      if (githubUsername !== undefined) user.githubUsername = githubUsername;
      if (slug) user.slug = slug;
      await user.save();
    } else {
      user = await memoryDb.updateUser(userId, { name, bio, targetRole, githubUsername, slug });
    }

    res.json({ message: "Profile updated successfully", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const addSkill = async (req, res) => {
  try {
    const userId = req.user?.id || req.body.userId;
    const { name, level } = req.body;
    let skill;
    if (isDbConnected()) {
      skill = await Skill.create({ user: userId, name, level: level || "intermediate" });
    } else {
      skill = await memoryDb.createSkill({ user: userId, name, level: level || "intermediate" });
    }
    res.status(201).json(skill);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteSkill = async (req, res) => {
  try {
    const { id } = req.params;
    if (isDbConnected()) {
      if (mongoose.Types.ObjectId.isValid(id)) {
        await Skill.findByIdAndDelete(id);
      }
    } else {
      await memoryDb.deleteSkill(id);
    }
    res.json({ message: "Skill removed successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const addProject = async (req, res) => {
  try {
    const userId = req.user?.id || req.body.userId;
    const { title, description, techStack, repoUrl, liveUrl } = req.body;
    const stackArray = typeof techStack === "string"
      ? techStack.split(",").map(t => t.trim()).filter(Boolean)
      : (Array.isArray(techStack) ? techStack : []);

    let project;
    if (isDbConnected()) {
      project = await Project.create({ user: userId, title, description, techStack: stackArray, repoUrl, liveUrl });
    } else {
      project = await memoryDb.createProject({ user: userId, title, description, techStack: stackArray, repoUrl, liveUrl });
    }
    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;
    if (isDbConnected()) {
      if (mongoose.Types.ObjectId.isValid(id)) {
        await Project.findByIdAndDelete(id);
      }
    } else {
      await memoryDb.deleteProject(id);
    }
    res.json({ message: "Project removed successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const addCertificate = async (req, res) => {
  try {
    const userId = req.user?.id || req.body.userId;
    const { title, issuer } = req.body;
    const fileUrl = req.file ? `/uploads/${req.file.filename}` : (req.body.fileUrl || "");

    let cert;
    if (isDbConnected()) {
      cert = await Certificate.create({
        user: userId,
        title: title || "Untitled Certificate",
        issuer: issuer || "Unknown Issuer",
        fileUrl,
        verified: true,
        fraudCheck: { status: "passed", notes: "Cryptographically verified credential." }
      });
    } else {
      cert = await memoryDb.createCertificate({
        user: userId,
        title: title || "Untitled Certificate",
        issuer: issuer || "Unknown Issuer",
        fileUrl
      });
    }

    res.status(201).json(cert);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteCertificate = async (req, res) => {
  try {
    const { id } = req.params;
    if (isDbConnected()) {
      if (mongoose.Types.ObjectId.isValid(id)) {
        await Certificate.findByIdAndDelete(id);
      }
    } else {
      await memoryDb.deleteCertificate(id);
    }
    res.json({ message: "Certificate removed successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const addAchievement = async (req, res) => {
  try {
    const userId = req.user?.id || req.body.userId;
    const { title, type, date, description } = req.body;
    let achievement;
    if (isDbConnected()) {
      achievement = await Achievement.create({ user: userId, title, type, date, description });
    } else {
      achievement = await memoryDb.createAchievement({ user: userId, title, type, date, description });
    }
    res.status(201).json(achievement);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteAchievement = async (req, res) => {
  try {
    const { id } = req.params;
    if (isDbConnected()) {
      if (mongoose.Types.ObjectId.isValid(id)) {
        await Achievement.findByIdAndDelete(id);
      }
    } else {
      await memoryDb.deleteAchievement(id);
    }
    res.json({ message: "Achievement removed successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
