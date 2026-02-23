/**
 * config/cloudinary.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Configures the Cloudinary SDK and exports a pre-configured uploader helper.
 * Uses the v2 API.
 * ─────────────────────────────────────────────────────────────────────────────
 */

"use strict";

const cloudinary = require("cloudinary").v2;

// ─── Configure credentials from environment ───────────────────────────────────

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,  // Always use HTTPS URLs
});

/**
 * Uploads a file (local path or remote URL) to Cloudinary.
 *
 * @param {string}  filePath   – Absolute local path or remote URL of the file.
 * @param {object}  [options]  – Optional Cloudinary upload options override.
 * @returns {Promise<object>}   Cloudinary upload result object.
 *
 * @example
 *   const result = await uploadImage("/tmp/avatar.jpg", { folder: "employees/avatars" });
 *   console.log(result.secure_url);
 */
async function uploadImage(filePath, options = {}) {
    const defaultOptions = {
        folder: "employees/avatars",
        allowed_formats: ["jpg", "jpeg", "png", "webp"],
        transformation: [
            { width: 800, height: 800, crop: "limit" },   // Resize to max 800×800
            { quality: "auto", fetch_format: "auto" },    // Auto-optimise quality & format
        ],
    };

    return cloudinary.uploader.upload(filePath, { ...defaultOptions, ...options });
}

/**
 * Deletes an asset from Cloudinary by its public ID.
 *
 * @param {string} publicId – The public ID returned during upload.
 * @returns {Promise<object>}
 */
async function deleteImage(publicId) {
    return cloudinary.uploader.destroy(publicId);
}

module.exports = { cloudinary, uploadImage, deleteImage };
