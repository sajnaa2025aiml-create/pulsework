
const Task = require("../models/Task.model");
const fs = require("fs/promises");
const path = require("path");

// UPLOAD ATTACHMENT
const uploadAttachment = async (req, res) => {
    let uploadedFilePath;

    try {
        const task = await Task.findOne({
            _id: req.params.id,
            createdBy: req.user._id
        });

        if (!task) {
            if (req.file) {
                await fs.unlink(req.file.path).catch(() => {});
            }

            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please select a PNG or JPG file"
            });
        }

        uploadedFilePath = req.file.path;

        const attachment = {
            fileName: req.file.filename,
            originalName: req.file.originalname,
            filePath: req.file.filename,
            mimeType: req.file.mimetype,
            size: req.file.size
        };

        task.attachments.push(attachment);

        await task.save();

        return res.status(201).json({
            success: true,
            message: "Attachment uploaded successfully",
            attachment: task.attachments[task.attachments.length - 1]
        });

    } catch (error) {
        if (uploadedFilePath) {
            await fs.unlink(uploadedFilePath).catch(() => {});
        }

        console.error("Upload attachment error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to upload attachment"
        });
    }
};

// DELETE ATTACHMENT
const deleteAttachment = async (req, res) => {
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

        const attachment = task.attachments.id(
            req.params.attachmentId
        );

        if (!attachment) {
            return res.status(404).json({
                success: false,
                message: "Attachment not found"
            });
        }

        const filePath = path.join(
            __dirname,
            "../uploads",
            attachment.fileName
        );

        await fs.unlink(filePath).catch(error => {
            if (error.code !== "ENOENT") {
                throw error;
            }
        });

        attachment.deleteOne();

        await task.save();

        return res.status(200).json({
            success: true,
            message: "Attachment deleted successfully"
        });

    } catch (error) {
        console.error("Delete attachment error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to delete attachment"
        });
    }
};



// GET TASK ATTACHMENTS
const getAttachments = async (req, res) => {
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
            count: task.attachments.length,
            attachments: task.attachments
        });

    } catch (error) {
        console.error("Get attachments error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch attachments"
        });
    }
};


module.exports = {
    uploadAttachment,
    getAttachments,
    deleteAttachment
};
