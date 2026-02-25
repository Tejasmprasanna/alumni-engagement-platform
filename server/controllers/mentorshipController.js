const Mentorship = require("../models/Mentorship");

// POST /api/mentorship/request
exports.requestMentorship = async (req, res) => {
    try {
        const { studentId, alumniId, message } = req.body;

        // Prevent duplicate pending requests from same student to same alumni
        const existingRequest = await Mentorship.findOne({
            studentId,
            alumniId,
            status: "pending"
        });

        if (existingRequest) {
            return res.status(400).json({
                success: false,
                message: "You already have a pending request with this alumni."
            });
        }

        const newRequest = new Mentorship({
            studentId,
            alumniId,
            message
        });

        await newRequest.save();

        res.status(201).json({
            success: true,
            data: newRequest
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: "Server error while sending mentorship request"
        });
    }
};

// GET /api/mentorship/student/:studentId
exports.getStudentRequests = async (req, res) => {
    try {
        const { studentId } = req.params;
        const requests = await Mentorship.find({ studentId }).sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            data: requests
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: "Server error while fetching student requests"
        });
    }
};

// GET /api/mentorship/alumni/:alumniId
exports.getAlumniRequests = async (req, res) => {
    try {
        const { alumniId } = req.params;
        const requests = await Mentorship.find({ alumniId }).sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            data: requests
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: "Server error while fetching alumni requests"
        });
    }
};

// PUT /api/mentorship/:id
exports.updateMentorshipStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        // Ensure status is valid
        if (!["accepted", "rejected"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status update"
            });
        }

        const updatedRequest = await Mentorship.findByIdAndUpdate(
            id,
            { status },
            { new: true }
        );

        if (!updatedRequest) {
            return res.status(404).json({
                success: false,
                message: "Mentorship request not found"
            });
        }

        res.status(200).json({
            success: true,
            data: updatedRequest
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: "Server error while updating status"
        });
    }
};
