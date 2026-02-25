const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const User = require("../models/User");


// ===============================
// GET MY PROFILE
// GET /api/profiles/me
// ===============================
router.get("/me", auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");
        res.json(user);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server error");
    }
});


// ===============================
// UPDATE MY PROFILE
// PUT /api/profiles/me
// ===============================
router.put("/me", auth, async (req, res) => {
    try {
        const { name, bio, skills, company, graduationYear } = req.body;

        const updatedFields = {};
        if (name) updatedFields.name = name;
        if (bio) updatedFields.bio = bio;
        if (skills) updatedFields.skills = skills;
        if (company) updatedFields.company = company;
        if (graduationYear) updatedFields.graduationYear = graduationYear;

        const user = await User.findByIdAndUpdate(
            req.user.id,
            { $set: updatedFields },
            { new: true }
        ).select("-password");

        res.json(user);

    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server error");
    }
});


module.exports = router;