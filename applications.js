const express = require("express");
const Application = require("../models/Application");
const Job = require("../models/job");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


// APPLY JOB (Only Job Seeker)
router.post("/apply/:jobId", authMiddleware, async (req, res) => {
    try {
        if (req.user.role !== "user") {
            return res.status(403).json({ message: "Only job seekers can apply" });
        }

        const job = await Job.findById(req.params.jobId);
        if (!job) {
            return res.status(404).json({ message: "Job not found" });
        }

        // Prevent duplicate apply
        const alreadyApplied = await Application.findOne({
            job: job._id,
            applicant: req.user.id
        });

        if (alreadyApplied) {
            return res.status(400).json({ message: "Already applied" });
        }

        const application = new Application({
            job: job._id,
            applicant: req.user.id
        });

        await application.save();
        res.status(201).json({ message: "Job applied successfully" });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// EMPLOYER - VIEW APPLICATIONS
router.get("/employer", authMiddleware, async (req, res) => {
    try {
        if (req.user.role !== "employer") {
            return res.status(403).json({ message: "Access denied" });
        }

        const applications = await Application.find()
            .populate("job")
            .populate("applicant", "name email");

        res.json(applications);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


module.exports = router;
