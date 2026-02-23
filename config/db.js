/**
 * config/db.js
 * ─────────────────────────────────────────────────────────────────────────────
 * MongoDB connection helper using Mongoose.
 * Call connectDB() once at application startup (server.js).
 * ─────────────────────────────────────────────────────────────────────────────
 */

"use strict";

const mongoose = require("mongoose");

/**
 * Establishes a connection to MongoDB Atlas (or local instance).
 * Reads MONGO_URI from environment variables.
 *
 * @returns {Promise<void>}
 */
async function connectDB() {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI, {
            // These options are defaults in Mongoose 7+ but kept for clarity
            serverSelectionTimeoutMS: 5000,
        });

        console.log(`✅  MongoDB connected: ${conn.connection.host}`);
    } catch (err) {
        console.error("❌  MongoDB connection error:", err.message);
        process.exit(1);
    }
}

// ─── Mongoose global settings ─────────────────────────────────────────────────

// Convert returned documents automatically (lean-like behaviour for virtuals)
mongoose.set("toJSON", { virtuals: true });
mongoose.set("toObject", { virtuals: true });

module.exports = connectDB;
