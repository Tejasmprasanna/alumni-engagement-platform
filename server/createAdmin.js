const mongoose = require("mongoose");
require("dotenv").config();
const User = require("./models/User");

async function createAdmin() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const existing = await User.findOne({ email: "admin@alumni.com" });
        if (existing) {
            console.log("Admin already exists");
            process.exit();
        }

        await User.create({
            name: "Super Admin",
            email: "admin@alumni.com",
            password: "admin123",
            role: "admin",
            approved: true
        });

        console.log("Admin created");
        process.exit();
    } catch (err) {
        console.error("Error creating admin:", err);
        process.exit(1);
    }
}

createAdmin();
