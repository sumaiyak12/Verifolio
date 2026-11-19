import mongoose from "mongoose";
import User from "../models/User.js";
import Skill from "../models/Skill.js";
import Certificate from "../models/Certificate.js";
import { askAI } from "../utils/aiClient.js";
import { memoryDb, memoryStore } from "../utils/memoryDb.js";

const isDbConnected = () => mongoose.connection.readyState === 1;

export const generateInterviewQuestions = async (req, res) => {
  try {
    const rawUserId = req.user?.id || req.body.userId;
    let user, skills = [], certs = [];

    if (isDbConnected()) {
      if (mongoose.Types.ObjectId.isValid(rawUserId)) {
        user = await User.findById(rawUserId);
      } else {
        user = (await User.findOne({ slug: rawUserId })) || (await User.findOne());
      }
      if (user) {
        skills = await Skill.find({ user: user._id });
        certs = await Certificate.find({ user: user._id, verified: true });
      }
    } else {
      user = (await memoryDb.findUserById(rawUserId)) || (await memoryDb.findUserBySlug(rawUserId)) || memoryStore.users[0];
      if (user) {
        skills = await memoryDb.findSkills(user._id || user.id);
        certs = await memoryDb.findCertificates(user._id || user.id);
      }
    }

    const skillNames = skills.map(s => s.name).join(", ") || "JavaScript, React, Node.js, Express, MongoDB";
    const certTitles = certs.map(c => c.title).join(", ") || "Full Stack Web Development";
    const resumeText = user?.resumeText || "Candidate with software engineering project experience";

    const prompt = `Generate 8 technical interview questions for a candidate with these skills: ${skillNames}.
Verified certificates: ${certTitles}.
Resume summary: ${resumeText}.
Return as a numbered list, mixing conceptual and practical/coding questions, ordered easy to hard.`;

    const questions = await askAI(prompt);
    res.json({ questions });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const chatWithResume = async (req, res) => {
  try {
    const rawUserId = req.user?.id || req.body.userId;
    const { question } = req.body;
    let user;

    if (isDbConnected()) {
      if (mongoose.Types.ObjectId.isValid(rawUserId)) {
        user = await User.findById(rawUserId);
      } else {
        user = (await User.findOne({ slug: rawUserId })) || (await User.findOne());
      }
    } else {
      user = (await memoryDb.findUserById(rawUserId)) || (await memoryDb.findUserBySlug(rawUserId)) || memoryStore.users[0];
    }

    const resumeText = user?.resumeText || `Candidate ${user?.name || "Developer"} with full stack web development experience in React, Node.js, and MongoDB.`;
    const prompt = `Here is a candidate's resume:\n${resumeText}\n\nAnswer this question about their readiness/next steps, grounded only in what's in the resume: "${question}"`;
    const answer = await askAI(prompt);
    res.json({ answer });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
