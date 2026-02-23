/**
 * utils/auth.js
 * ─────────────────────────────────────────────────────────────────────────────
 * JWT helpers: sign tokens and verify / decode tokens for the GraphQL context.
 * ─────────────────────────────────────────────────────────────────────────────
 */

"use strict";

const jwt = require("jsonwebtoken");

const SECRET = process.env.JWT_SECRET;
const EXPIRES = process.env.JWT_EXPIRES_IN || "7d";

/**
 * Signs a JWT containing the given payload.
 *
 * @param {object} payload – Data to embed (e.g. { id, username, role }).
 * @returns {string} Signed JWT string.
 */
function signToken(payload) {
    if (!SECRET) throw new Error("JWT_SECRET is not defined in environment");
    return jwt.sign(payload, SECRET, { expiresIn: EXPIRES });
}

/**
 * Verifies a JWT and returns the decoded payload.
 * Returns null (rather than throwing) when the token is absent or invalid
 * so that public resolvers still work without authentication.
 *
 * @param {string} token – Raw JWT string (without "Bearer " prefix).
 * @returns {object|null} Decoded payload or null.
 */
function getUser(token) {
    if (!token) return null;
    try {
        return jwt.verify(token, SECRET);
    } catch {
        return null;
    }
}

/**
 * GraphQL resolver guard — throws AuthenticationError when the context
 * has no authenticated user.
 *
 * Usage inside a resolver:
 *   requireAuth(context);
 *
 * @param {{ user: object|null }} context – Apollo Server context object.
 * @throws {Error} If user is not authenticated.
 */
function requireAuth(context) {
    if (!context.user) {
        throw new Error("Unauthorized: Please log in to access this resource.");
    }
}

module.exports = { signToken, getUser, requireAuth };
