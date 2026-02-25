const mongoose = require("mongoose");

const ReferralRequestSchema = new mongoose.Schema(
    {
        studentId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        alumniId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        message: { type: String, required: true },
        status: {
            type: String,
            enum: ["pending", "accepted", "rejected", "guidance"],
            default: "pending",
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("ReferralRequest", ReferralRequestSchema);
