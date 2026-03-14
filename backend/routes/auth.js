const express = require("express");
const router  = express.Router();
const jwt     = require("jsonwebtoken");
const User    = require("../models/User");

const JWT_SECRET  = process.env.JWT_SECRET || "neurolearn_secret_change_in_prod";
const JWT_EXPIRES = "30d";

function signToken(userId) {
  return jwt.sign({ id: userId }, JWT_SECRET, { expiresIn: JWT_EXPIRES });
}

function authMiddleware(req, res, next) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) return res.status(401).json({ error: "No token." });
  try {
    const decoded = jwt.verify(header.slice(7), JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired token." });
  }
}

// POST /api/auth/register
router.post("/register", async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ error: "Name, email, and password are required." });
    if (password.length < 6)
      return res.status(400).json({ error: "Password must be at least 6 characters." });

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ error: "Email already registered." });

    const user  = await User.create({ name, email, password });
    const token = signToken(user._id);
    res.status(201).json({ token, user: { _id: user._id, name: user.name, email: user.email, profile: user.profile, streak: user.streak, totalSessions: user.totalSessions } });
  } catch (e) { next(e); }
});

// POST /api/auth/login
router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "Email and password required." });

    // Demo account shortcut (no DB needed)
    if (email === "demo@neurolearn.ai" && password === "demo123") {
      return res.json({ token: signToken("demo_user"), user: { _id: "demo_user", name: "Demo User", email, profile: "default", streak: 3, totalSessions: 12 } });
    }

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ error: "Invalid email or password." });

    const ok = await user.comparePassword(password);
    if (!ok)  return res.status(401).json({ error: "Invalid email or password." });

    // Update lastActive + streak
    const now      = new Date();
    const lastDate = user.lastActive ? new Date(user.lastActive) : null;
    const dayDiff  = lastDate ? Math.floor((now - lastDate) / 86400000) : 999;
    if (dayDiff === 1) user.streak += 1;
    else if (dayDiff > 1) user.streak = 1;
    user.lastActive = now;
    await user.save();

    const token = signToken(user._id);
    res.json({ token, user: { _id: user._id, name: user.name, email: user.email, profile: user.profile, streak: user.streak, totalSessions: user.totalSessions } });
  } catch (e) { next(e); }
});

// GET /api/auth/me  (verify token & return user)
router.get("/me", authMiddleware, async (req, res, next) => {
  try {
    if (req.userId === "demo_user") {
      return res.json({ user: { _id: "demo_user", name: "Demo User", email: "demo@neurolearn.ai", profile: "default", streak: 3, totalSessions: 12 } });
    }
    const user = await User.findById(req.userId).select("-password");
    if (!user) return res.status(404).json({ error: "User not found." });
    res.json({ user });
  } catch (e) { next(e); }
});

module.exports = router;
module.exports.authMiddleware = authMiddleware;
