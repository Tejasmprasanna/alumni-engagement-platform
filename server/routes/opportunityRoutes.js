const express = require("express");
const router = express.Router();
const { createOpportunity, getMyOpportunities } = require("../controllers/opportunityController");

// POST /api/opportunities
router.post("/", createOpportunity);

// GET /api/opportunities/my/:userId
router.get("/my/:userId", getMyOpportunities);

module.exports = router;
