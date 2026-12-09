
const Activity = require("../models/Activity.model");

const logActivity = async (userId, taskId, action, details) => {
    try {
        await Activity.create({
            user: userId,
            task: taskId || null,
            action,
            details
        });
    } catch (error) {
        console.error("Activity logging failed:", error.message);
    }
};

module.exports = logActivity;
