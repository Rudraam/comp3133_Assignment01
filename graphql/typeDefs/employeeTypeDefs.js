/**
 * graphql/typeDefs/employeeTypeDefs.js
 * ─────────────────────────────────────────────────────────────────────────────
 * GraphQL type definitions for Employee CRUD operations.
 * ─────────────────────────────────────────────────────────────────────────────
 */

"use strict";

const { gql } = require("graphql-tag");

const employeeTypeDefs = gql`
  # ─── Types ───────────────────────────────────────────────────────────────────

  type ProfilePicture {
    url      : String
    public_id: String
  }

  type Employee {
    id             : ID!
    first_name     : String!
    last_name      : String!
    full_name      : String
    email          : String!
    gender         : String!
    designation    : String!
    department     : String!
    date_of_joining: String!
    salary         : Float!
    profile_picture: ProfilePicture
    is_active      : Boolean!
    createdAt      : String
    updatedAt      : String
  }

  # ─── Inputs ──────────────────────────────────────────────────────────────────

  input AddEmployeeInput {
    first_name     : String!
    last_name      : String!
    email          : String!
    gender         : String!
    designation    : String!
    department     : String!
    date_of_joining: String!
    salary         : Float!
  }

  input UpdateEmployeeInput {
    first_name     : String
    last_name      : String
    email          : String
    gender         : String
    designation    : String
    department     : String
    date_of_joining: String
    salary         : Float
    is_active      : Boolean
  }

  # ─── Queries & Mutations ─────────────────────────────────────────────────────

  extend type Query {
    """Retrieve all employees (auth required)."""
    getAllEmployees: [Employee!]!

    """Search employees by department or designation (auth required)."""
    searchEmployees(department: String, designation: String): [Employee!]!

    """Get a single employee by ID (auth required)."""
    getEmployeeById(id: ID!): Employee
  }

  extend type Mutation {
    """Add a new employee record (auth required)."""
    addEmployee(input: AddEmployeeInput!): Employee!

    """Update an existing employee by ID (auth required)."""
    updateEmployee(id: ID!, input: UpdateEmployeeInput!): Employee!

    """Soft-delete (deactivate) an employee by ID (auth required)."""
    deleteEmployee(id: ID!): String!

    """Upload / replace an employee's profile picture via Cloudinary (auth required)."""
    uploadEmployeePicture(id: ID!, filePath: String!): Employee!
  }
`;

module.exports = employeeTypeDefs;
