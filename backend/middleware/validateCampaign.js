const { body } = require("express-validator");

exports.validateCampaign = [
    body("title")
        .trim()
        .notEmpty()
        .withMessage("Title is required"),

    body("description")
        .trim()
        .isLength({ min: 20 })
        .withMessage("Description must be at least 20 characters"),

    body("goalAmount")
        .trim()                    // ✅ removes spaces
        .isFloat({ min: 1 })       // ✅ allows numbers in strings
        .withMessage("Goal amount must be a number"),

    body("whatsapp[number]")
        .trim()
        .notEmpty()
        .withMessage("WhatsApp number is required"),

    body("location[city]")
        .trim()
        .notEmpty()
        .withMessage("City is required"),

    body("location[province]")
        .trim()
        .notEmpty()
        .withMessage("Province is required"),
];