const express = require("express");
const router = express.Router();
const { applyToOpportunity } = require("../controllers/applicationController");

// POST /api/opportunities/apply/:id
router.post("/apply/:id", applyToOpportunity);

module.exports = router;
