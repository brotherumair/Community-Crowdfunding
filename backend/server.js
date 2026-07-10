const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const adminRoutes = require("./Routes/adminRoutes");
const adminCampaignRoutes = require("./Routes/adminCampaignRoutes");

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));

app.use(express.json());
app.use("/api/admin", adminRoutes);
app.use("/api/admin", adminCampaignRoutes);

// AUTH ROUTES
app.use("/api/auth", require("./Routes/authRoutes"));
app.use("/api/campaigns", require("./Routes/campaignRoutes"));
app.use("/api/admin/campaigns", require("./Routes/adminCampaignRoutes"));
app.use(require("./middleware/errorHandler"));
app.use("/api/donations", require("./Routes/donationRoutes"));

const PORT = process.env.PORT || 5000;

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error("MongoDB Connection Error:", err);
    });