
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");
const adminOnly = require("../middleware/role.middleware");

const {
    getAllUsers
} = require("../controllers/admin.controller");

// Admin-only endpoint
router.get(
    "/users",
    authMiddleware,
    adminOnly,
    getAllUsers
);

module.exports = router;
