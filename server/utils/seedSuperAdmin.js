import bcrypt from "bcryptjs";
import User from "../models/User.js";

const seedSuperAdmin = async () => {
    try {
        const email = "haysdavidtimothy@gmail.com";

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            console.log("Super Admin already exists");
            return;
        }

        const hashedPassword = await bcrypt.hash("abcd1234", 10);

        await User.create({
            name: "Super Admin",
            email: email,
            password: hashedPassword,
            role: "superadmin",
            isApproved: true
        });

        console.log("Super Admin created successfully");
    } catch (error) {
        console.error("Super Admin Seeding Failed:", error.message);
    }
};

export default seedSuperAdmin;
