/**
 * graphql/resolvers/userResolvers.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Resolvers for User authentication: signup, login, me.
 * ─────────────────────────────────────────────────────────────────────────────
 */

"use strict";

const User = require("../../models/User");
const { signToken, requireAuth } = require("../../utils/auth");

const userResolvers = {
    Query: {
        /**
         * Returns the currently authenticated user.
         * Protected — requires a valid JWT in the Authorization header.
         */
        me: async (_parent, _args, context) => {
            requireAuth(context);
            const user = await User.findById(context.user.id);
            if (!user) throw new Error("User not found.");
            return user;
        },
    },

    Mutation: {
        /**
         * Register a new user.
         * Validates uniqueness at the schema level (unique index on email & username).
         */
        signup: async (_parent, { input }) => {
            const { username, email, password, role } = input;

            // Duplicate check with a friendly message
            const existing = await User.findOne({ $or: [{ email }, { username }] });
            if (existing) {
                throw new Error(
                    existing.email === email
                        ? "An account with this email already exists."
                        : "This username is already taken."
                );
            }

            const user = await User.create({ username, email, password, role });
            const token = signToken({ id: user._id, username: user.username, role: user.role });

            return { token, user };
        },

        /**
         * Authenticate an existing user and return a JWT.
         */
        login: async (_parent, { input }) => {
            const { username, email, password } = input;

            if (!username && !email) {
                throw new Error("Please provide username or email.");
            }

            const user = await User.findOne(
                username ? { username } : { email }
            ).select("+password");
            
            if (!user) throw new Error("Invalid credentials.");

            const isMatch = await user.matchPassword(password);
            if (!isMatch) throw new Error("Invalid credentials.");

            const token = signToken({ id: user._id, username: user.username, role: user.role });

            return { token, user };
        },
    },
};

module.exports = userResolvers;
