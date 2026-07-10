const express = require("express");
const router = express.Router();
const {
    addAdmin,
    loginAdmin,
} = require("../controllers/authController");

router.post("/add-admin", addAdmin);
router.post("/login", loginAdmin);

module.exports = router;