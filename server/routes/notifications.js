const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");

// GET notifications
router.get("/", auth, async (req, res) => {
    res.json({ msg: "Notifications route working ✅" });
});

module.exports = router;