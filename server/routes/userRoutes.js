const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { getUserProfile, updateUserProfile } = require("../controllers/userController");

// GET all alumni
router.get("/alumni", async (req, res) => {
    try {
        const alumni = await User.find({ role: "alumni" }).select("-password");
        res.json(alumni);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// GET /api/users/:id
router.get("/:id", getUserProfile);

// PUT /api/users/:id
router.put("/:id", updateUserProfile);

module.exports = router;
