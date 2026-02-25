const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const Mentorship = require("../models/Mentorship");


// =====================================
// CREATE REQUEST (Student)
// POST /api/mentorship
// =====================================
router.post("/", auth, async (req, res) => {
    try {
        const { alumniId, message } = req.body;

        const request = new Mentorship({
            student: req.user.id,
            alumni: alumniId,
            message,
        });

        await request.save();
        res.json({ msg: "Mentorship request sent" });
    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
});


// =====================================
// GET MY REQUESTS
// GET /api/mentorship
// =====================================
router.get("/", auth, async (req, res) => {
    try {
        const requests = await Mentorship.find({
            $or: [{ student: req.user.id }, { alumni: req.user.id }]
        }).populate("student alumni", "name email");

        res.json(requests);
    } catch (err) {
        res.status(500).send("Server error");
    }
});


// =====================================
// ACCEPT / REJECT REQUEST (Alumni)
// PUT /api/mentorship/:id
// =====================================
router.put("/:id", auth, async (req, res) => {
    try {
        const { status } = req.body;

        const mentorship = await Mentorship.findById(req.params.id);
        if (!mentorship)
            return res.status(404).json({ msg: "Request not found" });

        if (mentorship.alumni.toString() !== req.user.id)
            return res.status(401).json({ msg: "Not authorized" });

        mentorship.status = status;
        await mentorship.save();

        res.json({ msg: "Request updated" });
    } catch (err) {
        res.status(500).send("Server error");
    }
});

module.exports = router;