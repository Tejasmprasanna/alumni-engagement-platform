const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

async function seed() {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/alumni");
        console.log("Connected to MongoDB (alumni)");

        const existing = await User.findOne({
            email: "haysdavidtimothy@gmail.com"
        });

        if (!existing) {
            // Note: We use bcrypt.hash here directly if we want to bypass the model hook OR 
            // just create the user and let the model hook hash it.
            // The user's script hashes it manually AND then passes it to User.create.
            // IF User.create triggers the 'save' hook, it will be hashed TWICE.
            // Let's check the hook again: userSchema.pre("save", async function () { ... })
            // Yes, it will be hashed twice if we pass a hashed password.

            // I will create it with the plaintext password so the model hook hashes it properly.
            await User.create({
                name: "Super Admin",
                email: "haysdavidtimothy@gmail.com",
                password: "abcd1234",
                role: "superadmin",
                isApproved: true
            });

            console.log("Superadmin created");
        } else {
            console.log("Superadmin already exists");
        }

        process.exit(0);
    } catch (err) {
        console.error("Seeding error:", err);
        process.exit(1);
    }
}

seed();
