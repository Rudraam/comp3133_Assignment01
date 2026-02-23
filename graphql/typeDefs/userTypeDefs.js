/**
 * graphql/typeDefs/userTypeDefs.js
 * ─────────────────────────────────────────────────────────────────────────────
 * GraphQL type definitions for User authentication operations.
 * Uses gql tagged template from graphql-tag (bundled with @apollo/server).
 * ─────────────────────────────────────────────────────────────────────────────
 */

"use strict";

const { gql } = require("graphql-tag");

const userTypeDefs = gql`
  # ─── Types ───────────────────────────────────────────────────────────────────

  type User {
    id       : ID!
    username : String!
    email    : String!
    role     : String!
    createdAt: String
    updatedAt: String
  }

  type AuthPayload {
    token: String!
    user : User!
  }

  # ─── Inputs ──────────────────────────────────────────────────────────────────

  input SignupInput {
    username: String!
    email   : String!
    password: String!
    role    : String
  }

  input LoginInput {
    username: String
    email   : String
    password: String!
  }

  # ─── Queries & Mutations ─────────────────────────────────────────────────────

  extend type Query {
    """Returns the currently authenticated user's profile."""
    me: User
  }

  extend type Mutation {
    """Register a new system user and return a JWT token."""
    signup(input: SignupInput!): AuthPayload!

    """Authenticate a user and return a JWT token."""
    login(input: LoginInput!): AuthPayload!
  }
`;

module.exports = userTypeDefs;
