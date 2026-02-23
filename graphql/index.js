/**
 * graphql/index.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Merges all type definitions and resolvers into a single executable schema
 * using @graphql-tools (ships with @apollo/server).
 * ─────────────────────────────────────────────────────────────────────────────
 */

"use strict";

const { makeExecutableSchema } = require("@graphql-tools/schema");
const { mergeResolvers } = require("@graphql-tools/merge");
const { gql } = require("graphql-tag");

// ─── Type Definitions ─────────────────────────────────────────────────────────

const userTypeDefs = require("./typeDefs/userTypeDefs");
const employeeTypeDefs = require("./typeDefs/employeeTypeDefs");

// Root types must be defined once; all domain schemas use `extend`
const rootTypeDefs = gql`
  type Query
  type Mutation
`;

// ─── Resolvers ────────────────────────────────────────────────────────────────

const userResolvers = require("./resolvers/userResolvers");
const employeeResolvers = require("./resolvers/employeeResolvers");

// ─── Build executable schema ──────────────────────────────────────────────────

const schema = makeExecutableSchema({
    typeDefs: [rootTypeDefs, userTypeDefs, employeeTypeDefs],
    resolvers: mergeResolvers([userResolvers, employeeResolvers]),
});

module.exports = { schema };
