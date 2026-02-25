const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const approved = require("../middleware/approvalMiddleware");
const Opportunity = require("../models/Opportunity");

//////////////////////////////////////////////////
// CREATE Opportunity (Alumni only)
//////////////////////////////////////////////////
router.post("/", auth, approved, async (req, res) => {
    try {
        if (req.user.role !== "alumni")
            return res.status(403).json({ message: "Only alumni can post" });

        const opportunity = await Opportunity.create({
            ...req.body,
            postedBy: req.user.id
        });

        res.json(opportunity);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

//////////////////////////////////////////////////
// GET all Opportunities (protected)
//////////////////////////////////////////////////
router.get("/", auth, async (req, res) => {
    try {
        const opportunities = await Opportunity
            .find()
            .populate("postedBy", "name email");

        res.json(opportunities);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

//////////////////////////////////////////////////
// APPLY to Opportunity (Students)
//////////////////////////////////////////////////
router.post("/apply/:id", auth, approved, async (req, res) => {
    try {
        const opp = await Opportunity.findById(req.params.id);

        if (!opp) return res.status(404).json({ message: "Not found" });

        if (opp.applicants.includes(req.user.id))
            return res.status(400).json({ message: "Already applied" });

        opp.applicants.push(req.user.id);
        await opp.save();

        res.json({ message: "Applied successfully 🎉" });
    } catch {
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;
// TEMP: Seed dummy opportunities
router.get("/seed", async (req, res) => {
    try {
        await Opportunity.deleteMany();

        const data = await Opportunity.insertMany([
            {
                title: "Frontend Intern",
                company: "Google",
                location: "Remote",
                description: "Work on React UI and design systems."
            },
            {
                title: "Backend Intern",
                company: "Microsoft",
                location: "Bangalore",
                description: "Node.js + MongoDB backend development."
            },
            {
                title: "AI Research Intern",
                company: "OpenAI",
                location: "Remote",
                description: "Work on LLM research and experiments."
            }
        ]);

        res.json({ msg: "Seeded!", data });
    } catch (err) {
        res.status(500).json(err);
    }
});