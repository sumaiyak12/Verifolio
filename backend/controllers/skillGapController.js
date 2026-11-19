import mongoose from "mongoose";
import Skill from "../models/Skill.js";
import { ROLE_ROADMAPS } from "../data/roadmaps.js";
import { memoryDb } from "../utils/memoryDb.js";

const isDbConnected = () => mongoose.connection.readyState === 1;

export const getSkillGap = async (req, res) => {
  try {
    const { goal } = req.query;
    const roadmap = ROLE_ROADMAPS[goal];
    if (!roadmap) {
      return res.status(400).json({ message: `No roadmap for "${goal}". Available: ${Object.keys(ROLE_ROADMAPS).join(", ")}` });
    }

    let skillDocs = [];
    if (isDbConnected()) {
      skillDocs = await Skill.find({ user: req.params.userId });
    } else {
      skillDocs = await memoryDb.findSkills(req.params.userId);
    }

    const userSkills = skillDocs.map((s) => s.name.toLowerCase());

    const have = [];
    const missing = [];
    roadmap.required.forEach((skill) => {
      if (userSkills.includes(skill.toLowerCase())) have.push(skill);
      else missing.push(skill);
    });

    const roadmapSuggestions = missing.map((skill) => ({
      skill,
      suggestion: roadmap.resources[skill] || `Build a small project focused on ${skill}`
    }));

    res.json({ goal, have, missing, roadmap: roadmapSuggestions });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};