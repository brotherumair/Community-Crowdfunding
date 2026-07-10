const Campaign = require("../models/Campaign");
const cloudinary = require("../config/cloudinary");

exports.createCampaign = async (req, res) => {
    try {
        /* ===============================
           SUPPORT JSON + FORMDATA
        =============================== */

        const title = req.body.title?.trim();
        const description = req.body.description?.trim();

        // ✅ sanitize + convert goalAmount
        const goalAmount = Number(req.body.goalAmount);

        // WhatsApp (FormData OR JSON)
        const countryCode =
            req.body["whatsapp[countryCode]"] ||
            req.body.whatsapp?.countryCode ||
            "+92";

        const number =
            req.body["whatsapp[number]"] ||
            req.body.whatsapp?.number;

        // Location (FormData OR JSON)
        const city =
            req.body["location[city]"] ||
            req.body.location?.city;

        const province =
            req.body["location[province]"] ||
            req.body.location?.province;

        /* ===============================
           VALIDATIONS
        =============================== */

        if (!title || !description || !req.body.goalAmount) {
            return res.status(400).json({
                message: "Title, description, and goal amount are required",
            });
        }

        if (isNaN(goalAmount) || goalAmount <= 0) {
            return res.status(400).json({
                message: "Goal amount must be a valid number",
            });
        }

        if (!number) {
            return res.status(400).json({
                message: "WhatsApp number required",
            });
        }

        if (!city || !province) {
            return res.status(400).json({
                message: "Location required",
            });
        }

        if (!req.files || req.files.length === 0) {
            return res.status(400).json({
                message: "At least one image is required",
            });
        }

        /* ===============================
           UPLOAD IMAGES TO CLOUDINARY
        =============================== */

        const imageUrls = [];

        for (const file of req.files) {
            const uploadRes = await cloudinary.uploader.upload(
                `data:${file.mimetype};base64,${file.buffer.toString("base64")}`,
                { folder: "campaigns" }
            );

            imageUrls.push(uploadRes.secure_url);
        }

        /* ===============================
           SAVE CAMPAIGN
        =============================== */

        const campaign = await Campaign.create({
            title,
            description,
            goalAmount,
            images: imageUrls,
            whatsapp: {
                countryCode,
                number,
            },
            location: {
                city,
                province,
            },
            status: "pending", // 🔒 admin approval flow
        });

        res.status(201).json({
            message: "Campaign submitted for admin approval",
            campaign,
        });
    } catch (error) {
        console.error("Create Campaign Error:", error);
        res.status(500).json({
            message: "Server  Error",
        });
    }
};
