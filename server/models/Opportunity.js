const mongoose = require("mongoose");

const OpportunitySchema = new mongoose.Schema({
    title: String,
    company: String,
    description: String,
    location: String,
    type: String, // Internship / Job / Mentorship
    createdBy: String, // demoAlumni001
    postedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    applicants: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }]
}, { timestamps: true });

module.exports = mongoose.model("Opportunity", OpportunitySchema);