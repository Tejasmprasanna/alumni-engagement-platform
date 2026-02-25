const Role = require("../models/Role");

const seedRoles = async () => {
    try {
        const count = await Role.countDocuments();
        if (count > 0) {
            console.log("Roles already seeded.");
            return;
        }

        const defaultRoles = [
            {
                name: "admin",
                permissions: {
                    manageUsers: true,
                    approveUsers: true,
                    postJobs: true,
                    applyJobs: false,
                    viewReports: true,
                    manageSettings: true
                }
            },
            {
                name: "alumni",
                permissions: {
                    manageUsers: false,
                    approveUsers: false,
                    postJobs: true,
                    applyJobs: false,
                    viewReports: false,
                    manageSettings: false
                }
            },
            {
                name: "student",
                permissions: {
                    manageUsers: false,
                    approveUsers: false,
                    postJobs: false,
                    applyJobs: true,
                    viewReports: false,
                    manageSettings: false
                }
            }
        ];

        await Role.insertMany(defaultRoles);
        console.log("Standard Roles & Permissions seeded successfully! 🛡️");
    } catch (err) {
        console.error("Error seeding roles:", err);
    }
};

module.exports = seedRoles;
