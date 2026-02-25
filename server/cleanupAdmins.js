const mongoose = require("mongoose");
const User = require("./models/User");
require("dotenv").config();

const cleanupAdmins = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB for cleanup...");

        const result = await User.deleteMany({
            role: "admin",
            email: { $ne: "admin@campus.com" }
        });

        console.log(`Deleted ${result.deletedCount} duplicate/legacy admin accounts.`);
        process.exit(0);
    } catch (err) {
        console.error("Cleanup error:", err);
        process.exit(1);
    }
};

cleanupAdmins();
