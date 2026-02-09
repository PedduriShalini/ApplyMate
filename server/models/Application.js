const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
    company: String,
    role: String,
    status: String,

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }

}, { timestamps: true });

module.exports = mongoose.model("Application", applicationSchema);
