
const mongoose = require("mongoose");

const attachmentSchema = new mongoose.Schema(
    {
        fileName: {
            type: String,
            required: true
        },

        originalName: {
            type: String,
            required: true
        },

        filePath: {
            type: String,
            required: true
        },

        mimeType: {
            type: String,
            enum: ["image/png", "image/jpeg"],
            required: true
        },

        size: {
            type: Number,
            required: true,
            max: 5 * 1024 * 1024
        },

        uploadedAt: {
            type: Date,
            default: Date.now
        }
    }
);

const taskSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
            minlength: 3,
            maxlength: 120
        },

        description: {
            type: String,
            default: ""
        },

        status: {
            type: String,
            enum: ["To do", "Doing", "Done"],
            default: "To do"
        },

        priority: {
            type: String,
            enum: ["Low", "Medium", "High", "Urgent"],
            default: "Medium"
        },

        dueDate: {
            type: Date,
            default: null
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        attachments: {
            type: [attachmentSchema],
            default: []
        }
    },
    {
        timestamps: true
    }
);

const Task = mongoose.model("Task", taskSchema);

module.exports = Task;
