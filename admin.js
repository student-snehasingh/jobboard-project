const express = require("express");
const User = require("../models/User");
const Job = require("../models/Job");
const Application = require("../models/Application");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// ADMIN CHECK
const isAdmin = (req, res, next) => {
    if (req.user.role !== "admin") {
        return res.status(403).json({ message: "Admin access only" });
    }
    next();
};

// GET ALL USERS
router.get("/users", authMiddleware, isAdmin, async (req, res) => {
    const users = await User.find().select("-password");
    res.json(users);
});

// GET ALL JOBS
router.get("/jobs", authMiddleware, isAdmin, async (req, res) => {
    const jobs = await Job.find();
    res.json(jobs);
});

// DELETE USER
router.delete("/user/:id", authMiddleware, isAdmin, async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted" });
});

// DELETE JOB
router.delete("/job/:id", authMiddleware, isAdmin, async (req, res) => {
    await Job.findByIdAndDelete(req.params.id);
    await Application.deleteMany({ job: req.params.id });
    res.json({ message: "Job deleted" });
});

// DASHBOARD STATS
router.get("/stats", authMiddleware, isAdmin, async (req, res) => {
    const users = await User.countDocuments();
    const jobs = await Job.countDocuments();
    const applications = await Application.countDocuments();

    res.json({
        totalUsers: users,
        totalJobs: jobs,
        totalApplications: applications
    });

    /* 🔹 GET ALL JOBS (ADMIN) */
router.get("/jobs", auth, role("admin"), async (req, res) => {
  const jobs = await Job.find().sort({ createdAt: -1 });
  res.json(jobs);
});

/* 🔹 APPROVE JOB */
router.put("/jobs/:id/approve", auth, role("admin"), async (req, res) => {
  await Job.findByIdAndUpdate(req.params.id, { status: "approved" });
  res.json({ message: "Job approved" });
});

/* 🔹 REMOVE / REJECT JOB */
router.delete("/jobs/:id", auth, role("admin"), async (req, res) => {
  await Job.findByIdAndDelete(req.params.id);
  res.json({ message: "Job removed" });
});
});


module.exports = router;
