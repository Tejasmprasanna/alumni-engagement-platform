const User = require('../models/User');
const bcrypt = require('bcryptjs');

const createDefaultAdmin = async () => {
    try {
        const existingAdmin = await User.findOne({
            $or: [{ role: "superadmin" }, { email: "haysdavidtimothy@gmail.com" }]
        });

        if (existingAdmin) {
            console.log("✔ Default superadmin already exists");
            return;
        }

        const hashedPassword = await bcrypt.hash("abcd1234", 10);

        const admin = new User({
            name: "Master Admin",
            email: "haysdavidtimothy@gmail.com",
            password: hashedPassword,
            role: "superadmin",
            isApproved: true,
        });

        await admin.save();
        console.log("🚀 Master Super Admin created: haysdavidtimothy@gmail.com");

    } catch (err) {
        console.log("Admin seed error:", err);
    }
};

module.exports = createDefaultAdmin;
