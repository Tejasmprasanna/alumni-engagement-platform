const User = require("./models/User");

const seedUser = async () => {
    try {
        const adminEmail = "admin@alumni.com";
        const existingAdmin = await User.findOne({ email: adminEmail });

        if (!existingAdmin) {
            const admin = new User({
                name: "Admin User",
                email: adminEmail,
                password: "admin123", // Will be hashed by pre-save hook
                role: "admin",
                isApproved: true
            });

            await admin.save();
            console.log("-----------------------------------------");
            console.log("DEV SEED READY: admin@alumni.com / admin123");
            console.log("-----------------------------------------");
        } else {
            console.log("Dev seed user already exists.");
        }
    } catch (err) {
        console.error("SEEDING ERROR:", err);
    }
};

module.exports = seedUser;
