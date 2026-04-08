const express = require("express");
const Job = require("../models/job");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// POST JOB (Only Employer)
router.post("/post", authMiddleware, async (req, res) => {
    try {
        if (req.user.role !== "employer") {
            return res.status(403).json({ message: "Access denied" });
        }

        const job = new Job({
            ...req.body,
            createdBy: req.user.id
        });

        await job.save();
        res.status(201).json({ message: "Job posted successfully" });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET ALL JOBS (Public)
router.get("/", async (req, res) => {
    try {
        const jobs = await Job.find().populate("createdBy", "name email");
        res.json(jobs);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;

