const router = require("express").Router();
const auth = require("../middleware/auth");
const admin = require("../middleware/adminMiddleware");
const User = require("../models/User");
const Job = require("../models/Job");
const Role = require("../models/Role");
const Settings = require("../models/Settings");

// @route   GET api/admin/stats
// @desc    Get real-time platform metrics (requested by user)
router.get("/stats", auth, admin, async (req, res) => {
    try {
        const now = new Date();
        const startOfDay = new Date(now.setHours(0, 0, 0, 0));
        const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));

        const stats = {
            totalUsers: await User.countDocuments(),
            approvedUsers: await User.countDocuments({ isApproved: true }),
            pendingUsers: await User.countDocuments({ isApproved: false, role: { $nin: ["admin", "superadmin"] } }),
            adminsCount: await User.countDocuments({ role: { $in: ["admin", "superadmin"] } }),
            studentsCount: await User.countDocuments({ role: "student" }),
            alumniCount: await User.countDocuments({ role: "alumni" }),
            newToday: await User.countDocuments({ createdAt: { $gte: startOfDay } }),
            newThisWeek: await User.countDocuments({ createdAt: { $gte: startOfWeek } })
        };

        res.json(stats);
    } catch (err) {
        console.error(stats);
        res.status(500).json({ message: "Server error" });
    }
});

// Legacy analytics for backward compatibility
router.get("/analytics", auth, admin, async (req, res) => {
    try {
        const stats = {
            totalUsers: await User.countDocuments(),
            students: await User.countDocuments({ role: "student" }),
            alumni: await User.countDocuments({ role: "alumni" }),
            admins: await User.countDocuments({ role: { $in: ["admin", "superadmin"] } }),
            approvedUsers: await User.countDocuments({ isApproved: true }),
        };
        res.json(stats);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// @route   GET api/admin/users
// @desc    Get all non-admin users (pending or approved)
router.get("/users", auth, admin, async (req, res) => {
    try {
        const { pending } = req.query;
        let query = { role: { $nin: ["admin", "superadmin"] } };

        if (pending === "true") {
            query.isApproved = false;
        }

        const users = await User.find(query).select("-password").sort({ createdAt: -1 });
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// @route   PUT api/admin/users/role/:id
// @desc    Change user role
router.put("/users/role/:id", auth, admin, async (req, res) => {
    try {
        const { role } = req.body;
        await User.findByIdAndUpdate(req.params.id, { role });
        res.json({ message: "Role updated" });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// @route   PATCH api/admin/users/:id/toggle-approval
// @desc    Toggle user approval (requested by user)
router.patch("/users/:id/toggle-approval", auth, admin, async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: "User not found" });

        if (["admin", "superadmin"].includes(user.role)) {
            return res.status(400).json({ message: "Administrative accounts are automatically approved" });
        }

        user.isApproved = !user.isApproved;
        await user.save();
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// @route   DELETE api/admin/users/:id
// @desc    Delete a user
router.delete("/users/:id", auth, admin, async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.json({ message: "User deleted" });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// @route   GET api/admin/roles
router.get("/roles", auth, admin, async (req, res) => {
    try {
        const roles = await Role.find();
        res.json(roles);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// @route   POST api/admin/roles
router.post("/roles", auth, admin, async (req, res) => {
    try {
        const role = await Role.create(req.body);
        res.json(role);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// @route   DELETE api/admin/roles/:id
router.delete("/roles/:id", auth, admin, async (req, res) => {
    try {
        await Role.findByIdAndDelete(req.params.id);
        res.json({ message: "Role deleted" });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// @route   GET api/admin/reports
router.get("/reports", auth, admin, async (req, res) => {
    try {
        const usersPerRole = await User.aggregate([
            { $group: { _id: "$role", count: { $sum: 1 } } }
        ]);

        const approvedVsPending = await User.aggregate([
            { $group: { _id: "$isApproved", count: { $sum: 1 } } }
        ]);

        res.json({
            usersPerRole,
            approvedVsPending
        });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;
