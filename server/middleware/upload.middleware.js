
const multer = require("multer");
const path = require("path");
const crypto = require("crypto");

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, "../uploads"));
    },

    filename: (req, file, cb) => {
        const uniqueName =
            crypto.randomUUID() + path.extname(file.originalname).toLowerCase();

        cb(null, uniqueName);
    }
});

// Allow only PNG and JPG/JPEG files
const fileFilter = (req, file, cb) => {
    const allowedTypes = [
        "image/png",
        "image/jpeg"
    ];

    const extension = path.extname(file.originalname).toLowerCase();

    const allowedExtensions = [".png", ".jpg", ".jpeg"];

    if (
        allowedTypes.includes(file.mimetype) &&
        allowedExtensions.includes(extension)
    ) {
        cb(null, true);
    } else {
        cb(new Error("Only PNG and JPG files are allowed"), false);
    }
};

// Configure Multer
const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

module.exports = upload;
