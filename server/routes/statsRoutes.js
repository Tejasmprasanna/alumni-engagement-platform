const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.get("/dashboard", async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();

        const activeStudents = await User.countDocuments({ role: "student" });

        const verifiedAlumni = await User.countDocuments({
            role: "alumni",
            isVerifiedAlumni: true
        });

        const openRoles = 0; // placeholder until jobs model exists

        res.json({
            totalUsers,
            activeStudents,
            verifiedAlumni,
            openRoles
        });
    } catch (err) {
        console.error("Dashboard stats error:", err);
        res.status(500).json({ message: "Failed to fetch stats" });
    }
});

module.exports = router;
