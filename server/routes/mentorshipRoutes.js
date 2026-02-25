const express = require("express");
const router = express.Router();
const {
    requestMentorship,
    getStudentRequests,
    getAlumniRequests,
    updateMentorshipStatus
} = require("../controllers/mentorshipController");

// POST /api/mentorship/request
router.post("/request", requestMentorship);

// GET /api/mentorship/student/:studentId
router.get("/student/:studentId", getStudentRequests);

// GET /api/mentorship/alumni/:alumniId
router.get("/alumni/:alumniId", getAlumniRequests);

// PUT /api/mentorship/:id
router.put("/:id", updateMentorshipStatus);

module.exports = router;
