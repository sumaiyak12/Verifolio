import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import User from "../models/User.js";
import { memoryDb } from "../utils/memoryDb.js";

const genToken = (user) =>
  jwt.sign(
    { id: user._id || user.id, role: user.role, name: user.name, slug: user.slug },
    process.env.JWT_SECRET || "verifolio_jwt_secret_key_2026_verifolio",
    { expiresIn: "7d" }
  );

const isDbConnected = () => mongoose.connection.readyState === 1;

export const register = async (req, res) => {
  try {
    const { name, email, password, role, slug } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email, and password are required" });
    }

    let finalSlug = slug
      ? slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, "")
      : name.trim().toLowerCase().replace(/[^a-z0-9-]/g, "-");
    if (!finalSlug) finalSlug = undefined;

    const hashed = await bcrypt.hash(password, 10);

    if (isDbConnected()) {
      const exists = await User.findOne({ email });
      if (exists) return res.status(400).json({ message: "Email already in use" });

      if (finalSlug) {
        const slugExists = await User.findOne({ slug: finalSlug });
        if (slugExists) {
          finalSlug = `${finalSlug}-${Math.floor(100 + Math.random() * 900)}`;
        }
      }

      const user = await User.create({ name, email, password: hashed, role, slug: finalSlug });
      return res.status(201).json({
        token: genToken(user),
        user: { id: user._id, name: user.name, email: user.email, role: user.role, slug: user.slug }
      });
    } else {
      // In-Memory Fallback when MongoDB connection is down/unreachable
      const exists = await memoryDb.findUserByEmail(email);
      if (exists) return res.status(400).json({ message: "Email already in use" });

      if (finalSlug) {
        const slugExists = await memoryDb.findUserBySlug(finalSlug);
        if (slugExists) {
          finalSlug = `${finalSlug}-${Math.floor(100 + Math.random() * 900)}`;
        }
      }

      const user = await memoryDb.createUser({ name, email, password: hashed, role, slug: finalSlug });
      return res.status(201).json({
        token: genToken(user),
        user: { id: user._id, name: user.name, email: user.email, role: user.role, slug: user.slug }
      });
    }
  } catch (err) {
    console.error("Register Error:", err);
    res.status(500).json({ message: err.message || "Registration failed" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    let user;
    if (isDbConnected()) {
      user = await User.findOne({ email });
    } else {
      user = await memoryDb.findUserByEmail(email);
    }

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    res.json({
      token: genToken(user),
      user: { id: user._id || user.id, name: user.name, email: user.email, role: user.role, slug: user.slug }
    });
  } catch (err) {
    console.error("Login Error:", err);
    res.status(500).json({ message: err.message || "Login failed" });
  }
};
