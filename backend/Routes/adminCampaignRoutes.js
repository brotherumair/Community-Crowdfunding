const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const Campaign = require("../models/Campaign");
const mongoose = require("mongoose");
const Donation = require("../models/Donation");

// View pending campaigns
router.get("/pending", auth, async (req, res) => {
    const campaigns = await Campaign.find({ status: "pending" });
    res.json(campaigns);
});

// Approve campaign
router.put("/:id/approve", auth, async (req, res) => {
    const campaign = await Campaign.findByIdAndUpdate(
        req.params.id,
        { status: "approved" },
        { new: true }
    );
    res.json(campaign);
});

router.get("/:id/total", auth, async (req, res) => {
    const total = await Donation.aggregate([
        { $match: { campaignId: new mongoose.Types.ObjectId(req.params.id) } },
        { $group: { _id: null, sum: { $sum: "$amount" } } }
    ]);

    res.json({ total: total[0]?.sum || 0 });
});

module.exports = router;
