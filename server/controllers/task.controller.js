
const Task = require("../models/Task.model");
const logActivity = require("../utils/activity.js");

// GET ALL TASKS
const getAllTasks = async (req, res) => {
    try {
        const { status, priority } = req.query;

        const filter = {
            createdBy: req.user._id
        };

        if (status) filter.status = status;
        if (priority) filter.priority = priority;

        const tasks = await Task.find(filter)
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: tasks.length,
            tasks
        });

    } catch (error) {
        console.error("Get tasks error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch tasks"
        });
    }
};

// GET SINGLE TASK
const getTaskById = async (req, res) => {
    try {
        const task = await Task.findOne({
            _id: req.params.id,
            createdBy: req.user._id
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        return res.status(200).json({
            success: true,
            task
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch task"
        });
    }
};

// CREATE TASK
const createTask = async (req, res) => {
    try {
        const {
            title,
            description,
            status,
            priority,
            dueDate
        } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Task title is required"
            });
        }

        const task = await Task.create({
            title,
            description,
            status,
            priority,
            dueDate: dueDate || null,
            createdBy: req.user._id
        });

        await logActivity(
    req.user._id,
    task._id,
    "TASK_CREATED",
    `Created task: ${task.title}`
);

        return res.status(201).json({
            success: true,
            message: "Task created successfully",
            task
        });

    } catch (error) {
        console.error("Create task error:", error.message);

        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE TASK
const updateTask = async (req, res) => {
    try {
        const allowedFields = [
            "title",
            "description",
            "status",
            "priority",
            "dueDate"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid fields provided for update"
            });
        }

        const task = await Task.findOneAndUpdate(
            {
                _id: req.params.id,
                createdBy: req.user._id
            },
            updates,
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        await logActivity(
    req.user._id,
    task._id,
    "TASK_UPDATED",
    `Updated task: ${task.title}`
);

        return res.status(200).json({
            success: true,
            message: "Task updated successfully",
            task
        });

    } catch (error) {
        console.error("Update task error:", error.message);

        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE TASK
const deleteTask = async (req, res) => {
    try {
        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            createdBy: req.user._id
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }


        await logActivity(
    req.user._id,
    task._id,
    "TASK_DELETED",
    `Deleted task: ${task.title}`
);



        return res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        console.error("Delete task error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to delete task"
        });
    }
};

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};
