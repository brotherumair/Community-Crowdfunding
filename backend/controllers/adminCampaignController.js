const Campaign = require("../models/Campaign");

// GET PENDING
exports.getPendingCampaigns = async (req, res) => {
    try {
        const campaigns = await Campaign.find({ status: "pending" }).sort({ createdAt: -1 });
        res.json(campaigns);
    } catch (error) {
        res.status(500).json({ message: "Error fetching pending campaigns" });
    }
};

// GET ALL (New)
exports.getAllCampaigns = async (req, res) => {
    try {
        const campaigns = await Campaign.find().sort({ createdAt: -1 });
        res.json(campaigns);
    } catch (error) {
        res.status(500).json({ message: "Error fetching all campaigns" });
    }
};

// APPROVE
exports.approveCampaign = async (req, res) => {
    try {
        const campaign = await Campaign.findByIdAndUpdate(req.params.id, { status: "approved" }, { new: true });
        res.json(campaign);
    } catch (error) {
        res.status(500).json({ message: "Approval failed" });
    }
};

// REJECT
exports.rejectCampaign = async (req, res) => {
    try {
        const campaign = await Campaign.findByIdAndUpdate(req.params.id, { status: "rejected" }, { new: true });
        res.json(campaign);
    } catch (error) {
        res.status(500).json({ message: "Rejection failed" });
    }
};

// DELETE (New)
exports.deleteCampaign = async (req, res) => {
    try {
        await Campaign.findByIdAndDelete(req.params.id);
        res.json({ message: "Campaign deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Delete failed" });
    }
};