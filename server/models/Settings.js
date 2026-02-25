const mongoose = require("mongoose");
const SettingsSchema = new mongoose.Schema({
    // Platform Config
    siteName: { type: String, default: "AlumniSphere" },
    allowRegistrations: { type: Boolean, default: true },
    autoApproveStudents: { type: Boolean, default: false },
    maintenanceMode: { type: Boolean, default: false },

    // Email Config
    smtpHost: { type: String, default: "" },
    smtpPort: { type: String, default: "587" },
    senderEmail: { type: String, default: "" },

    // Security
    jwtExpiry: { type: String, default: "7d" },
    forceLogoutTimestamp: { type: Date, default: Date.now }
});
module.exports = mongoose.model("Settings", SettingsSchema);
