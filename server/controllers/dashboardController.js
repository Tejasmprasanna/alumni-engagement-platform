const Opportunity = require("../models/Opportunity");

exports.getDashboardData = async (req, res) => {
    try {
        const { userId } = req.params;

        if (!userId) {
            return res.status(400).json({ msg: "User ID is required" });
        }

        // Opportunities created by this user
        const myOpportunities = await Opportunity.find({ createdBy: userId });

        // Opportunities applied by this user
        const appliedOpportunities = await Opportunity.find({ applicants: userId });

        res.status(200).json({
            myOpportunities,
            appliedOpportunities
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: "Server error" });
    }
};
