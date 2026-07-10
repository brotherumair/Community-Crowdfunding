const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema({
    campaignId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Campaign",
        required: true
    },

    donorName: String,

    amount: {
        type: Number,
        required: true
    },

    method: String,

    reference: String,

    payerNumber: String,   // mobile or bank account

    otpVerified: {
        type: Boolean,
        default: false
    },

    receiptId: String

}, { timestamps: true });

module.exports = mongoose.model("Donation", donationSchema);
