const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const ReferralRequest = require("../models/ReferralRequest");
const User = require("../models/User");

// Request Referral
router.post("/request/:alumniId", auth, async (req, res) => {
    try {
        const { alumniId } = req.params;
        const { message } = req.body;
        const studentId = req.user.id;

        // Anti-spam: max 3 pending requests
        const pendingCount = await ReferralRequest.countDocuments({
            studentId,
            status: "pending"
        });

        if (pendingCount >= 3) {
            return res.status(400).json({ message: "You have reached the maximum of 3 pending referral requests" });
        }

        const newRequest = await ReferralRequest.create({
            studentId,
            alumniId,
            message
        });

        res.status(201).json({ message: "Referral request sent successfully", request: newRequest });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// My Requests (for Alumni)
router.get("/my-requests", auth, async (req, res) => {
    try {
        const requests = await ReferralRequest.find({ alumniId: req.user.id })
            .populate("studentId", "name email department graduationYear")
            .sort("-createdAt");
        res.json(requests);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// Respond to Request (for Alumni)
router.patch("/respond/:id", auth, async (req, res) => {
    try {
        const { status } = req.body; // accepted, rejected, guidance
        const request = await ReferralRequest.findOne({
            _id: req.params.id,
            alumniId: req.user.id
        });

        if (!request) return res.status(404).json({ message: "Request not found" });

        request.status = status;
        await request.save();

        res.json({ message: `Response sent: ${status}` });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// Student's sent requests
router.get("/sent", auth, async (req, res) => {
    try {
        const requests = await ReferralRequest.find({ studentId: req.user.id })
            .populate("alumniId", "name company designation")
            .sort("-createdAt");
        res.json(requests);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;