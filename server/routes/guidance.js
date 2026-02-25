const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const { isVerifiedAlumni } = require("../middleware/roleMiddleware");
const GuidanceArticle = require("../models/GuidanceArticle");

// Create Guidance (Verified Alumni Only)
router.post("/create", auth, isVerifiedAlumni, async (req, res) => {
    try {
        const { title, category, content } = req.body;
        const article = await GuidanceArticle.create({
            authorId: req.user.id,
            title,
            category,
            content
        });
        res.status(201).json({ message: "Guidance article published successfully", article });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// Get All
router.get("/all", async (req, res) => {
    try {
        const articles = await GuidanceArticle.find()
            .populate("authorId", "name company designation")
            .sort("-createdAt");
        res.json(articles);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;
