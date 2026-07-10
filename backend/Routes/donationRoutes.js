const express = require("express");
const router = express.Router();
const Donation = require("../models/Donation");
const Campaign = require("../models/Campaign");

const otpStore = {}; // temporary memory store

// ================= GENERATE OTP =================
router.post("/:id/generate-otp", async (req, res) => {
    try {
        const { sessionId } = req.body;

        if (!sessionId) {
            return res.status(400).json({ message: "Session ID required" });
        }

        const otp = Math.floor(1000 + Math.random() * 9000).toString();

        otpStore[sessionId] = {
            otp,
            expires: Date.now() + 30000, // 30 seconds
        };

        res.json({ otp }); // DEMO ONLY — normally send SMS
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "OTP generation failed" });
    }
});


// ================= CONFIRM DONATION =================
router.post("/:id", async (req, res) => {
    try {
        const {
            amount,
            donorName,
            method,
            reference,
            payerNumber,
            otp,
            sessionId,
        } = req.body;

        // 🔹 Validate OTP
        const stored = otpStore[sessionId];

        if (!stored || stored.otp !== otp || Date.now() > stored.expires) {
            return res.status(400).json({ message: "Invalid or expired OTP" });
        }

        // 🔹 Find Campaign
        const campaign = await Campaign.findById(req.params.id);

        if (!campaign) {
            return res.status(404).json({ message: "Campaign not found" });
        }

        const donateAmount = Number(amount);

        if (!donateAmount || donateAmount <= 0) {
            return res.status(400).json({ message: "Invalid donation amount" });
        }

        // 🔹 Generate receipt ID
        const receiptId = "RCPT-" + Math.floor(100000 + Math.random() * 900000);

        // 🔹 Create Donation
        const donation = await Donation.create({
            campaignId: campaign._id,
            donorName,
            amount: donateAmount,
            method,
            reference,
            payerNumber,
            otpVerified: true,
            receiptId,
        });

        // 🔹 Update Campaign Total
        campaign.totalCollected += donateAmount;
        await campaign.save();

        // 🔹 Clear OTP
        delete otpStore[sessionId];


        res.status(201).json({
            message: "Donation successful",
            donation,
            campaignTitle: campaign.title,
            totalCollected: campaign.totalCollected,
            receiptId,
        });

    } catch (error) {
        console.error("DONATION ERROR:", error);
        res.status(500).json({ message: "Donation failed" });
    }
});

module.exports = router;
