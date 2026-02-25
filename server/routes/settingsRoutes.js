const express = require("express");
const Settings = require("../models/Settings");
const auth = require("../middleware/auth");
const admin = require("../middleware/adminMiddleware");
const router = express.Router();

// @route   GET /api/settings
// @desc    Get system settings, create if not exist
router.get("/", auth, admin, async (req, res) => {
    try {
        let settings = await Settings.findOne();
        if (!settings) {
            settings = await Settings.create({});
        }
        res.json(settings);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});

// @route   PUT /api/settings
// @desc    Update system settings
router.put("/", auth, admin, async (req, res) => {
    try {
        let settings = await Settings.findOne();
        if (!settings) {
            settings = await Settings.create({});
        }
        settings = await Settings.findByIdAndUpdate(
            settings._id,
            req.body,
            { new: true }
        );
        res.json(settings);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;
