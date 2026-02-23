/**
 * graphql/resolvers/employeeResolvers.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Resolvers for Employee CRUD + Cloudinary picture upload.
 * All operations require a valid JWT (enforced via requireAuth).
 *
 * Validation errors from Mongoose are caught and re-thrown with human-readable
 * field-level messages using formatValidationErrors().
 * ─────────────────────────────────────────────────────────────────────────────
 */

"use strict";

const { Employee, formatValidationErrors } = require("../../models/Employee");
const { uploadImage, deleteImage } = require("../../config/cloudinary");
const { requireAuth } = require("../../utils/auth");

// ─── Shared error handler ─────────────────────────────────────────────────────

/**
 * Converts a Mongoose ValidationError into a readable GraphQL error,
 * or re-throws any other error as-is.
 *
 * @param {Error} err
 */
function handleMongooseError(err) {
    // Mongoose schema validation failed
    if (err.name === "ValidationError") {
        const fields = formatValidationErrors(err);
        const message = Object.values(fields).join(" | ");
        throw new Error(`Validation failed: ${message}`);
    }

    // MongoDB unique index violation (E11000)
    if (err.code === 11000) {
        const duplicateField = Object.keys(err.keyValue || {})[0] || "field";
        throw new Error(
            `Duplicate value: an employee with this ${duplicateField} already exists.`
        );
    }

    // Everything else — re-throw unchanged
    throw err;
}

// ─── Resolvers ────────────────────────────────────────────────────────────────

const employeeResolvers = {
    Query: {
        // ── GET ALL ──────────────────────────────────────────────────────────────

        getAllEmployees: async (_parent, _args, context) => {
            requireAuth(context);
            return Employee.find({ is_active: true }).sort({ createdAt: -1 });
        },

        // ── SEARCH (by department and/or designation, case-insensitive) ───────────

        searchEmployees: async (_parent, { department, designation }, context) => {
            requireAuth(context);

            if (!department && !designation) {
                return Employee.find({ is_active: true }).sort({ createdAt: -1 });
            }

            const conditions = [];
            if (department) conditions.push({ department });
            if (designation) conditions.push({ designation });

            return Employee.find({
                is_active: true,
                $or: conditions
            }).sort({ createdAt: -1 });
        },

        // ── GET BY ID ────────────────────────────────────────────────────────────

        getEmployeeById: async (_parent, { id }, context) => {
            requireAuth(context);
            const employee = await Employee.findById(id);
            if (!employee) throw new Error(`Employee with id "${id}" not found.`);
            return employee;
        },
    },

    Mutation: {
        // ── CREATE ───────────────────────────────────────────────────────────────

        addEmployee: async (_parent, { input }, context) => {
            requireAuth(context);
            try {
                return await Employee.create(input);
            } catch (err) {
                handleMongooseError(err);
            }
        },

        // ── UPDATE ───────────────────────────────────────────────────────────────

        updateEmployee: async (_parent, { id, input }, context) => {
            requireAuth(context);
            try {
                const employee = await Employee.findByIdAndUpdate(
                    id,
                    { $set: input },
                    { new: true, runValidators: true, context: "query" }
                );
                if (!employee) throw new Error(`Employee with id "${id}" not found.`);
                return employee;
            } catch (err) {
                handleMongooseError(err);
            }
        },

        // ── SOFT DELETE ──────────────────────────────────────────────────────────

        deleteEmployee: async (_parent, { id }, context) => {
            requireAuth(context);

            const employee = await Employee.findByIdAndDelete(id);

            if (!employee) throw new Error(`Employee with id "${id}" not found.`);
            return `Employee "${employee.first_name} ${employee.last_name}" has been successfully deleted.`;
        },

        // ── CLOUDINARY PICTURE UPLOAD ────────────────────────────────────────────

        uploadEmployeePicture: async (_parent, { id, filePath }, context) => {
            requireAuth(context);

            const employee = await Employee.findById(id);
            if (!employee) throw new Error(`Employee with id "${id}" not found.`);

            // Delete the old Cloudinary asset before replacing it
            if (employee.profile_picture?.public_id) {
                await deleteImage(employee.profile_picture.public_id);
            }

            // Upload and store the new image reference
            const result = await uploadImage(filePath, {
                public_id: `employee_${id}`,  // deterministic public ID prevents duplicates
            });

            employee.profile_picture = {
                url: result.secure_url,
                public_id: result.public_id,
            };

            return employee.save();
        },
    },

    // ─── Field resolver: expose Mongoose virtual ─────────────────────────────

    Employee: {
        full_name: (parent) => `${parent.first_name} ${parent.last_name}`,
    },
};

module.exports = employeeResolvers;
