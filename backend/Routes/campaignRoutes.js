const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const { validateCampaign } = require("../middleware/validateCampaign");
const { validationResult } = require("express-validator");
const { campaignLimiter } = require("../middleware/rateLimit");

const Campaign = require("../models/Campaign");
const { createCampaign } = require("../controllers/campaignController");


router.get("/", async (req, res) => {
    try {
        const campaigns = await Campaign.find({ status: "approved" })
            .sort({ createdAt: -1 });

        res.json(campaigns);
    } catch (error) {
        console.error("Fetch Campaigns Error:", error);
        res.status(500).json({ message: "Failed to fetch campaigns" });
    }
});


router.get("/:id", async (req, res) => {
    try {
        const campaign = await Campaign.findById(req.params.id);

        if (!campaign) {
            return res.status(404).json({
                message: "Campaign not found",
            });
        }

        // Only allow approved campaigns publicly
        if (campaign.status !== "approved") {
            return res.status(404).json({
                message: "Campaign not approved yet",
            });
        }

        res.json(campaign);
    } catch (error) {
        console.error("Fetch Single Campaign Error:", error);
        res.status(500).json({
            message: "Server error fetching campaign",
        });
    }
});

/* ======================================================
   CREATE CAMPAIGN
====================================================== */
router.post(
    "/",
    campaignLimiter,

    // Multer (Images only)
    upload.array("images", 5),

    // Express-validator rules
    validateCampaign,

    // Validation handler
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                errors: errors.array(),
            });
        }

        if (req.body.goalAmount) {
            req.body.goalAmount = Number(req.body.goalAmount);
        }

        next();
    },

    // Controller
    createCampaign
);

/* ======================================================
   MULTER + UPLOAD ERROR HANDLER
====================================================== */
router.use((err, req, res, next) => {
    console.error("Upload Error:", err);

    if (
        err.message === "Only images are allowed" ||
        err.message === "Only image files are allowed"
    ) {
        return res.status(400).json({ message: "Only images are allowed" });
    }

    if (err.code === "LIMIT_FILE_SIZE") {
        return res
            .status(400)
            .json({ message: "Image size too large (max 5MB)" });
    }

    if (err.code === "LIMIT_UNEXPECTED_FILE") {
        return res
            .status(400)
            .json({ message: "Maximum 5 images allowed" });
    }

    return res
        .status(500)
        .json({ message: err.message || "Upload failed" });
});

module.exports = router;