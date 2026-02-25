const express = require("express");
const Role = require("../models/Role");
const auth = require("../middleware/auth");
const admin = require("../middleware/adminMiddleware");
const router = express.Router();

// @route   GET /api/roles
// @desc    Get all roles
router.get("/", auth, admin, async (req, res) => {
    try {
        const roles = await Role.find();
        res.json(roles);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// @route   PUT /api/roles/:id
// @desc    Update role permissions
router.put("/:id", auth, admin, async (req, res) => {
    try {
        const updated = await Role.findByIdAndUpdate(
            req.params.id,
            { permissions: req.body.permissions },
            { new: true }
        );
        res.json(updated);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;
