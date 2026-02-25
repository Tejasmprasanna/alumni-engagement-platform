const Opportunity = require("../models/Opportunity");

exports.createOpportunity = async (req, res) => {
    try {
        const { title, company, description, location, type, createdBy } = req.body;

        const newOpportunity = new Opportunity({
            title,
            company,
            description,
            location,
            type,
            createdBy
        });

        await newOpportunity.save();
        res.status(201).json(newOpportunity);
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: "Server error" });
    }
};

exports.getMyOpportunities = async (req, res) => {
    try {
        const { userId } = req.params;
        const opportunities = await Opportunity.find({ createdBy: userId });
        res.status(200).json(opportunities);
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: "Server error" });
    }
};
