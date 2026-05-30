const mongoose = require("mongoose");

const ApplicationSchema = new mongoose.Schema({
    userId: String,
    jobId: String,
    status: { type: String, default: "pending" }
});

module.exports = mongoose.model("Application", ApplicationSchema);