const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
require("dotenv").config();

mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/alumni").then(async () => {
    const existing = await User.findOne({
        email: "haysdavidtimothy@gmail.com",
    });

    if (existing) {
        console.log("Admin already exists");
        process.exit();
    }

    const hashed = await bcrypt.hash("abcd1234", 10);

    await User.create({
        name: "Super Admin",
        email: "haysdavidtimothy@gmail.com",
        password: hashed,
        role: "admin",
        isApproved: true
    });

    console.log("ADMIN CREATED SUCCESSFULLY");
    process.exit();
}).catch(err => {
    console.error("SEEDING ERROR:", err);
    process.exit(1);
});
