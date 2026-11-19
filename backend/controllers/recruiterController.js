import mongoose from "mongoose";
import User from "../models/User.js";
import Skill from "../models/Skill.js";
import Certificate from "../models/Certificate.js";
import { memoryStore } from "../utils/memoryDb.js";

const isDbConnected = () => mongoose.connection.readyState === 1;

export const searchCandidates = async (req, res) => {
  try {
    const { skills, query } = req.query;

    if (isDbConnected()) {
      let userFilter = { role: "candidate" };
      if (query) userFilter.name = { $regex: query, $options: "i" };

      let candidateIds = null;
      if (skills && skills.trim()) {
        const skillNames = skills.split(",").map((s) => s.trim()).filter(Boolean);
        if (skillNames.length > 0) {
          const regexes = skillNames.map((s) => new RegExp(`^${s}$`, "i"));
          const matches = await Skill.find({ name: { $in: regexes } }).distinct("user");
          candidateIds = matches;
          userFilter._id = { $in: candidateIds };
        }
      }

      const users = await User.find(userFilter).select("-password");

      const results = await Promise.all(
        users.map(async (u) => {
          const [skillDocs, certDocs] = await Promise.all([
            Skill.find({ user: u._id }),
            Certificate.find({ user: u._id, verified: true })
          ]);
          return {
            id: u._id,
            name: u.name,
            slug: u.slug,
            trustScore: u.trustScore || 85,
            skills: skillDocs.map((s) => s.name),
            verifiedCertificates: certDocs.length
          };
        })
      );

      return res.json(results);
    } else {
      // In-Memory search
      let candidates = memoryStore.users.filter(u => u.role === "candidate");
      if (query && query.trim()) {
        const q = query.trim().toLowerCase();
        candidates = candidates.filter(u => u.name.toLowerCase().includes(q) || (u.slug || "").toLowerCase().includes(q));
      }

      if (skills && skills.trim()) {
        const skillList = skills.split(",").map(s => s.trim().toLowerCase()).filter(Boolean);
        if (skillList.length > 0) {
          candidates = candidates.filter(u => {
            const uSkills = memoryStore.skills
              .filter(s => String(s.user) === String(u._id) || String(s.user) === String(u.id))
              .map(s => s.name.toLowerCase());
            return skillList.some(reqSkill => uSkills.some(us => us.includes(reqSkill)));
          });
        }
      }

      const results = candidates.map(u => {
        const skillDocs = memoryStore.skills.filter(s => String(s.user) === String(u._id) || String(s.user) === String(u.id));
        const certDocs = memoryStore.certificates.filter(c => String(c.user) === String(u._id) || String(c.user) === String(u.id));
        return {
          id: u._id || u.id,
          name: u.name,
          slug: u.slug,
          trustScore: u.trustScore || 90,
          skills: skillDocs.map(s => s.name),
          verifiedCertificates: certDocs.length
        };
      });

      return res.json(results);
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
