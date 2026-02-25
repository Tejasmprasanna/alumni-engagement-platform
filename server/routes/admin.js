const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const { requireAdmin } = require("../middleware/roleMiddleware");
const User = require("../models/User");
const ReferralRequest = require("../models/ReferralRequest");
const InterviewExperience = require("../models/InterviewExperience");
const Opportunity = require("../models/Opportunity");
const Mentorship = require("../models/Mentorship");

// GET all pending alumni
router.get("/pending-alumni", auth, requireAdmin, async (req, res) => {
    try {
        const pendingAlumni = await User.find({
            role: "alumni",
            verificationStatus: "pending"
        });
        res.json(pendingAlumni);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// Verify alumni
router.patch("/verify-alumni/:id", auth, requireAdmin, async (req, res) => {
    try {
        const { action } = req.body;
        const user = await User.findById(req.user.id); // Wait, req.params.id is the alumni to verify

        const alumni = await User.findById(req.params.id);
        if (!alumni) return res.status(404).json({ message: "Alumni not found" });

        if (action === "approve") {
            alumni.verificationStatus = "approved";
            alumni.isVerifiedAlumni = true;
        } else if (action === "reject") {
            alumni.verificationStatus = "rejected";
            alumni.isVerifiedAlumni = false;
        } else {
            return res.status(400).json({ message: "Invalid action" });
        }

        await alumni.save();
        res.json({ message: `Alumni ${action}ed successfully` });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// GET all users
router.get("/users", auth, requireAdmin, async (req, res) => {
    try {
        const users = await User.find().select("-password").sort({ createdAt: -1 });
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// Admin Analytics
router.get("/analytics", auth, requireAdmin, async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalStudents = await User.countDocuments({ role: "student" });
        const totalAlumni = await User.countDocuments({ role: "alumni" });
        const totalMentorshipRequests = await Mentorship.countDocuments();
        const totalReferralRequests = await ReferralRequest.countDocuments();
        const totalOpportunities = await Opportunity.countDocuments();
        const totalInterviewPosts = await InterviewExperience.countDocuments();

        res.json({
            totalUsers,
            totalStudents,
            totalAlumni,
            totalMentorshipRequests,
            totalReferralRequests,
            totalOpportunities,
            totalInterviewPosts
        });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// Pending Interviews
router.get("/interviews/pending", auth, requireAdmin, async (req, res) => {
    try {
        const pendingInterviews = await InterviewExperience.find({ status: "pending" }).populate("authorId", "name email");
        res.json(pendingInterviews);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// Moderate Interview
router.patch("/interviews/:id", auth, requireAdmin, async (req, res) => {
    try {
        const { status } = req.body; // approved / rejected
        const interview = await InterviewExperience.findById(req.params.id);
        if (!interview) return res.status(404).json({ message: "Interview experience not found" });

        interview.status = status;
        await interview.save();
        res.json({ message: `Interview experience ${status} successfully` });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;