const mongoose = require("mongoose");

const MentorshipSchema = new mongoose.Schema({
    studentId: {
        type: String,
        required: true
    },
    alumniId: {
        type: String,
        required: true
    },
    message: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["pending", "accepted", "rejected"],
        default: "pending"
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Mentorship", MentorshipSchema);