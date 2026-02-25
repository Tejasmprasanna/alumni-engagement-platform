const User = require("../models/User");

exports.requireAdmin = (req, res, next) => {
    if (req.user && req.user.role === "admin") {
        next();
    } else {
        return res.status(403).json({ message: "Admin access required" });
    }
};

exports.isVerifiedAlumni = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);
        if (user && user.role === "alumni" && user.isVerifiedAlumni) {
            next();
        } else {
            return res.status(403).json({ message: "Verified alumni access required" });
        }
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
};

exports.authorizeRoles = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ message: "Access denied" });
        }
        next();
    };
};
