/**
 * models/Employee.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Mongoose schema for Employee records.
 *
 * Validation rules (per assignment spec):
 *  - first_name    : required, 2–50 chars
 *  - last_name     : required, 2–50 chars
 *  - email         : required, unique, valid format
 *  - gender        : required, enum ["Male", "Female", "Other"]
 *  - designation   : required
 *  - salary        : required, minimum 1000
 *  - date_of_joining: required
 *  - department    : required
 *  - profile_picture: optional Cloudinary reference
 *  - timestamps    : createdAt, updatedAt (automatic)
 * ─────────────────────────────────────────────────────────────────────────────
 */

"use strict";

const mongoose = require("mongoose");

// ─── Schema Definition ────────────────────────────────────────────────────────

const employeeSchema = new mongoose.Schema(
    {
        // ── Personal Information ───────────────────────────────────────────────────

        first_name: {
            type: String,
            required: [true, "First name is required"],
            trim: true,
            minlength: [2, "First name must be at least 2 characters long"],
            maxlength: [50, "First name must not exceed 50 characters"],
        },

        last_name: {
            type: String,
            required: [true, "Last name is required"],
            trim: true,
            minlength: [2, "Last name must be at least 2 characters long"],
            maxlength: [50, "Last name must not exceed 50 characters"],
        },

        email: {
            type: String,
            required: [true, "Email address is required"],
            unique: true,                     // enforced via MongoDB unique index
            lowercase: true,
            trim: true,
            match: [
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                "Please provide a valid email address (e.g. john.doe@example.com)",
            ],
        },

        gender: {
            type: String,
            required: [true, "Gender is required"],
            enum: {
                values: ["Male", "Female", "Other"],
                message: "Gender must be one of: Male, Female, Other",
            },
        },

        // ── Employment Information ─────────────────────────────────────────────────

        designation: {
            type: String,
            required: [true, "Designation is required"],
            trim: true,
            minlength: [2, "Designation must be at least 2 characters long"],
            maxlength: [100, "Designation must not exceed 100 characters"],
        },

        department: {
            type: String,
            required: [true, "Department is required"],
            trim: true,
            minlength: [2, "Department must be at least 2 characters long"],
            maxlength: [100, "Department must not exceed 100 characters"],
        },

        salary: {
            type: Number,
            required: [true, "Salary is required"],
            min: [1000, "Salary must be at least 1,000"],
        },

        date_of_joining: {
            type: Date,
            required: [true, "Date of joining is required"],
            validate: {
                validator(value) {
                    // Must not be a future date
                    return value <= new Date();
                },
                message: "Date of joining cannot be a future date",
            },
        },

        // ── Profile Picture (Cloudinary) ──────────────────────────────────────────

        profile_picture: {
            url: { type: String, default: null },  // Cloudinary secure_url
            public_id: { type: String, default: null },  // for deletion / replacement
        },

        // ── Status ────────────────────────────────────────────────────────────────

        is_active: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,   // Automatically adds createdAt and updatedAt fields
    }
);

// ─── Virtual: full_name ───────────────────────────────────────────────────────

employeeSchema.virtual("full_name").get(function () {
    return `${this.first_name} ${this.last_name}`;
});

// ─── Indexes ──────────────────────────────────────────────────────────────────

employeeSchema.index({ department: 1 });
employeeSchema.index({ designation: 1 });
// NOTE: the unique: true on `email` above already creates an index automatically.

// ─── Helper: format Mongoose validation errors into a clean object ─────────────

/**
 * Extracts Mongoose ValidationError details into a flat key→message map.
 *
 * Usage (in a resolver or route handler):
 *
 *   try {
 *     await employee.save();
 *   } catch (err) {
 *     if (err.name === "ValidationError") {
 *       const errors = formatValidationErrors(err);
 *       // errors → { first_name: "First name is required", salary: "Salary must be at least 1,000" }
 *     }
 *   }
 *
 * @param {import("mongoose").Error.ValidationError} err
 * @returns {{ [field: string]: string }}
 */
function formatValidationErrors(err) {
    return Object.fromEntries(
        Object.entries(err.errors).map(([field, detail]) => [field, detail.message])
    );
}

// ─── Model Export ─────────────────────────────────────────────────────────────

const Employee = mongoose.model("Employee", employeeSchema);

module.exports = { Employee, formatValidationErrors };
