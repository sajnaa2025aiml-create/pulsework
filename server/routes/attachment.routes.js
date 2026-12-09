
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");
const upload = require("../middleware/upload.middleware");

const {
    uploadAttachment,
    getAttachments,
    deleteAttachment
} = require("../controllers/attachment.controller");

// Return a clear response for Multer errors
const handleUploadError = (err, req, res, next) => {
    if (err instanceof require("multer").MulterError) {
        return res.status(400).json({
            success: false,
            message: err.code === "LIMIT_FILE_SIZE"
                ? "File size must not exceed 5 MB"
                : err.message
        });
    }

    if (err) {
        return res.status(400).json({
            success: false,
            message: err.message
        });
    }

    next();
};

// Get attachments
router.get("/:id/attachments", authMiddleware, getAttachments);

// Upload attachment
router.post(
    "/:id/attachments",
    authMiddleware,
    upload.single("file"),
    handleUploadError,
    uploadAttachment
);

// Delete attachment
router.delete(
    "/:id/attachments/:attachmentId",
    authMiddleware,
    deleteAttachment
);

module.exports = router;
