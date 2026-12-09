
const express = require("express");
const router = express.Router();

const {
    getRecentActivities
} = require("../controllers/activity.controller");

const authMiddleware = require("../middleware/auth.middleware");

router.get("/", authMiddleware, getRecentActivities);

module.exports = router;
