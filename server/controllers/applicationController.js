const Opportunity = require("../models/Opportunity");

exports.applyToOpportunity = async (req, res) => {
    try {
        const { userId } = req.body;
        const { id } = req.params;

        if (!userId) {
            return res.status(400).json({ msg: "User ID is required" });
        }

        const opportunity = await Opportunity.findById(id);

        if (!opportunity) {
            return res.status(404).json({ msg: "Opportunity not found" });
        }

        // Check if user already applied
        if (opportunity.applicants.includes(userId)) {
            return res.status(400).json({ msg: "Already applied" });
        }

        // Add user to applicants array
        opportunity.applicants.push(userId);
        await opportunity.save();

        res.status(200).json({ msg: "Applied successfully", data: opportunity });
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: "Server error" });
    }
};
