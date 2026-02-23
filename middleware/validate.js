/**
 * middleware/validate.js
 * ─────────────────────────────────────────────────────────────────────────────
 * express-validator helper: collects validation errors and responds with 422.
 * Used by REST routes; GraphQL inputs are validated within resolvers.
 * ─────────────────────────────────────────────────────────────────────────────
 */

"use strict";

const { validationResult } = require("express-validator");

/**
 * Express middleware that checks for validation errors produced by
 * express-validator's `check` / `body` rules earlier in the chain.
 *
 * On error → responds with 422 Unprocessable Entity + structured error array.
 * On success → passes control to the next middleware / route handler.
 *
 * @example
 *   router.post(
 *     "/signup",
 *     [body("email").isEmail(), validate],
 *     signupController
 *   );
 */
function validate(req, res, next) {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(422).json({
            success: false,
            errors: errors.array().map((e) => ({
                field: e.path,
                message: e.msg,
            })),
        });
    }

    next();
}

module.exports = validate;
