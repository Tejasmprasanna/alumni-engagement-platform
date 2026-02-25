module.exports = (req, res, next) => {
    if (!req.user || !req.user.approved) {
        return res.status(403).json({
            message: "Your account is not approved by admin yet"
        });
    }
    next();
};
