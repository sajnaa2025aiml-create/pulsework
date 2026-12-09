
const express = require("express");
const router = express.Router();

const {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
} = require("../controllers/task.controller");

const authMiddleware = require("../middleware/auth.middleware");

// All task routes require authentication

router.get("/", authMiddleware, getAllTasks);

router.get("/:id", authMiddleware, getTaskById);

router.post("/", authMiddleware, createTask);

router.patch("/:id", authMiddleware, updateTask);

router.delete("/:id", authMiddleware, deleteTask);

module.exports = router;
