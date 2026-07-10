const mongoose = require("mongoose");

const campaignSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
            minlength: 5,
            maxlength: 150,
        },
        goalAmount: {
            type: Number,
            required: true,
            min: 1,
        },
        // NEW: Track money raised
        totalCollected: {
            type: Number,
            default: 0,
        },
        images: {
            type: [String],
            required: true,
            validate: [arr => arr.length > 0, "At least one image is required"],
        },
        whatsapp: {
            countryCode: { type: String, default: "+92" },
            number: { type: String, required: true },
        },
        location: {
            city: { type: String, required: true, trim: true },
            province: {
                type: String,
                required: true,
                enum: [
                    "Punjab", "Sindh", "Khyber Pakhtunkhwa", "Balochistan",
                    "Gilgit-Baltistan", "Azad Jammu & Kashmir",
                ],
            },
        },
        description: {
            type: String,
            required: true,
            minlength: 20,
        },
        status: {
            type: String,
            enum: ["pending", "approved", "rejected"],
            default: "pending",
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Campaign", campaignSchema);