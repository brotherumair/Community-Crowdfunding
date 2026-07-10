const express = require("express");
const router = express.Router();

const { changePassword } = require("../controllers/authController");
const auth = require("../middleware/authMiddleware");
const isAdmin = require("../middleware/isAdmin");

const {
    getAdminStats,
    getAllTransactions
} = require("../controllers/adminStatsController");

const {
    getPendingCampaigns,
    getAllCampaigns,
    approveCampaign,
    rejectCampaign,
    deleteCampaign,
} = require("../controllers/adminCampaignController");

/* =====================================
   ADMIN DASHBOARD
===================================== */
router.get("/stats", auth, isAdmin, getAdminStats);


/* =====================================
   TRANSACTIONS HISTORY
===================================== */
router.get("/transactions", auth, isAdmin, getAllTransactions);


/* =====================================
   CAMPAIGN MANAGEMENT
===================================== */

// Pending campaigns
router.get("/campaigns/pending", auth, isAdmin, getPendingCampaigns);

// All campaigns
router.get("/campaigns", auth, isAdmin, getAllCampaigns);

// Approve campaign
router.put("/campaigns/:id/approve", auth, isAdmin, approveCampaign);

// Reject campaign
router.put("/campaigns/:id/reject", auth, isAdmin, rejectCampaign);

// Delete campaign
router.delete("/campaigns/:id", auth, isAdmin, deleteCampaign);

// Change password
router.put("/change-password", auth, changePassword);

module.exports = router;
