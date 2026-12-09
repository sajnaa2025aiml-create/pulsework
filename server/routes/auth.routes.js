
const express = require("express");
const router = express.Router();

const {
    signup,
    login,
    logout,
    getMe
} = require("../controllers/auth.controller");

const authMiddleware = require("../middleware/auth.middleware");

// Public routes
router.post("/signup", signup);
router.post("/login", login);

// Protected routes
router.post("/logout", authMiddleware, logout);
router.get("/me", authMiddleware, getMe);

module.exports = router;
