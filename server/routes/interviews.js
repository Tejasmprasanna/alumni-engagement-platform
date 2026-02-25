const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const InterviewExperience = require("../models/InterviewExperience");

// Create Experience
router.post("/create", auth, async (req, res) => {
    try {
        const { company, role, domain, difficulty, content } = req.body;
        const experience = await InterviewExperience.create({
            authorId: req.user.id,
            company,
            role,
            domain,
            difficulty,
            content
        });
        res.status(201).json({ message: "Interview experience submitted for review", experience });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// Get All Approved
router.get("/all", async (req, res) => {
    try {
        const experiences = await InterviewExperience.find({ status: "approved" })
            .populate("authorId", "name")
            .sort("-createdAt");
        res.json(experiences);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;
