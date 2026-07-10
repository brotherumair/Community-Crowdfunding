const rateLimit = require("express-rate-limit");

exports.campaignLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 1, // 1 campaigns per IP
    message: "Too many campaign submissions. Try again later.",
});