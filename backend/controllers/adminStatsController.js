const Campaign = require("../models/Campaign");
const Donation = require("../models/Donation");

/* =====================================
   GET ALL TRANSACTIONS
===================================== */
exports.getAllTransactions = async (req, res) => {
    try {
        const transactions = await Donation.find()
            .populate("campaignId", "title")
            .sort({ createdAt: -1 });

        res.json(transactions);
    } catch (error) {
        console.error("GET ALL TRANSACTIONS ERROR:", error);
        res.status(500).json({ message: "Failed to fetch transactions" });
    }
};
/* =====================================
   ADMIN DASHBOARD STATS
===================================== */
exports.getAdminStats = async (req, res) => {
    try {

        // TOTAL CAMPAIGNS
        const totalCampaigns = await Campaign.countDocuments();

        // TOTAL DONATIONS COUNT
        const totalDonations = await Donation.countDocuments();

        // CAMPAIGN LIST
        const campaigns = await Campaign.find().select(
            "title goalAmount status totalCollected"
        );

        // TOTAL DONATION AMOUNT
        const totalAmountAgg = await Donation.aggregate([
            {
                $group: {
                    _id: null,
                    total: { $sum: "$amount" },
                },
            },
        ]);

        const totalAmount = totalAmountAgg[0]?.total || 0;

        // RECENT DONATIONS
        const recentDonations = await Donation.find()
            .populate("campaignId", "title")
            .sort({ createdAt: -1 })
            .limit(4);

        res.json({
            totalCampaigns,
            totalDonations,
            totalAmount,
            campaigns,
            recentDonations,
        });

    } catch (error) {
        console.error("ADMIN STATS ERROR:", error);
        res.status(500).json({ message: "Failed to load admin stats" });
    }
};
