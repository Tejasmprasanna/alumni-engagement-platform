const express = require("express");
const User = require("../models/User");
const auth = require("../middleware/auth");
const admin = require("../middleware/adminMiddleware");

const router = express.Router();

router.get("/dashboard-stats", auth, admin, async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const approvedUsers = await User.countDocuments({ isApproved: true });
        const pendingUsers = await User.countDocuments({ isApproved: false });

        const students = await User.countDocuments({ role: "student" });
        const alumni = await User.countDocuments({ role: "alumni" });
        const admins = await User.countDocuments({ role: "admin" });

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const week = new Date();
        week.setDate(week.getDate() - 7);

        const newToday = await User.countDocuments({
            createdAt: { $gte: today }
        });

        const newWeek = await User.countDocuments({
            createdAt: { $gte: week }
        });

        res.json({
            totalUsers,
            approvedUsers,
            pendingUsers,
            students,
            alumni,
            admins,
            newToday,
            newWeek
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: "Analytics error" });
    }
});

module.exports = router;
