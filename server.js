/**
 * server.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Entry point for the Employee Management System API.
 * Bootstraps Express v5, Apollo Server v4 (GraphQL), MongoDB, and Cloudinary.
 * ─────────────────────────────────────────────────────────────────────────────
 */

"use strict";

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { ApolloServer } = require("@apollo/server");
const { expressMiddleware } = require("@as-integrations/express5");

const connectDB = require("./config/db");
const { schema } = require("./graphql");        // merged typeDefs + resolvers
const { getUser } = require("./utils/auth");

// ─── Initialise Express ───────────────────────────────────────────────────────

const app = express();

app.use(cors());
app.use(bodyParser.json());

// ─── Health-check REST endpoint ───────────────────────────────────────────────

app.get("/health", (_req, res) =>
  res.json({ status: "ok", timestamp: new Date().toISOString() })
);

// ─── Bootstrap function ───────────────────────────────────────────────────────

async function startServer() {
  // 1. Connect to MongoDB
  await connectDB();

  // 2. Create Apollo Server v4
  const apolloServer = new ApolloServer({
    schema,
    /*
     * In production, disable introspection so the schema is not exposed.
     */
    introspection: process.env.NODE_ENV !== "production",
    formatError: (formattedError, error) => {
      // Strip internal stack traces from client-facing errors in production
      console.error("[GraphQL Error]", error);
      return process.env.NODE_ENV === "production"
        ? { message: formattedError.message }
        : formattedError;
    },
  });

  // 3. Start Apollo (required before using expressMiddleware)
  await apolloServer.start();

  // 4. Mount GraphQL endpoint on Express
  app.use(
    "/graphql",
    expressMiddleware(apolloServer, {
      /*
       * context is called on every request.
       * We decode the JWT (if present) and attach the user payload so
       * resolvers can enforce authentication / authorisation.
       */
      context: async ({ req }) => {
        const token = (req.headers.authorization || "").replace("Bearer ", "");
        const user = getUser(token);
        return { user };
      },
    })
  );

  // 5. Start HTTP server
  const PORT = process.env.PORT || 4000;
  app.listen(PORT, () => {
    console.log(`\n🚀  Server ready at http://localhost:${PORT}`);
    console.log(`📡  GraphQL endpoint : http://localhost:${PORT}/graphql`);
    console.log(`🏥  Health check     : http://localhost:${PORT}/health\n`);
  });
}

startServer().catch((err) => {
  console.error("❌  Failed to start server:", err);
  process.exit(1);
});
