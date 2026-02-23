/**
 * middleware/upload.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Multer middleware for handling file uploads before passing to Cloudinary.
 * Files are held in memory (Buffer) — no disk writes on the server.
 * ─────────────────────────────────────────────────────────────────────────────
 */

"use strict";

const multer = require("multer");

const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_FILE_SIZE_MB = 5;

const storage = multer.memoryStorage();

/**
 * Validates the uploaded file's MIME type.
 */
function fileFilter(_req, file, cb) {
    if (ALLOWED_MIME_TYPES.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(
            new Error(`Unsupported file type. Allowed: ${ALLOWED_MIME_TYPES.join(", ")}`),
            false
        );
    }
}

const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: MAX_FILE_SIZE_MB * 1024 * 1024 },
});

module.exports = upload;
