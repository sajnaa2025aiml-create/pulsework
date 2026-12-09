
const Activity = require("../models/Activity.model");

// GET RECENT ACTIVITIES
const getRecentActivities = async (req, res) => {
    try {
        const activities = await Activity.find({
            user: req.user._id
        })
            .populate("user", "name email")
            .populate("task", "title")
            .sort({ createdAt: -1 })
            .limit(10);

        return res.status(200).json({
            success: true,
            count: activities.length,
            activities
        });

    } catch (error) {
        console.error("Activity fetch error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch activities"
        });
    }
};

module.exports = {
    getRecentActivities
};
