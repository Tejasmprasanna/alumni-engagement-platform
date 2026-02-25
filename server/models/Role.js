const mongoose = require("mongoose");
const RoleSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    permissions: {
        manageUsers: { type: Boolean, default: false },
        approveUsers: { type: Boolean, default: false },
        postJobs: { type: Boolean, default: false },
        applyJobs: { type: Boolean, default: false },
        viewReports: { type: Boolean, default: false },
        manageSettings: { type: Boolean, default: false }
    }
});
module.exports = mongoose.model("Role", RoleSchema);
