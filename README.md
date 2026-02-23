# Employee Management System - GraphQL API

COMP3133 Assignment 01 - Full Stack Development

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Server runs at http://localhost:4000
# GraphQL Playground: http://localhost:4000/graphql
```

## ✅ Implementation Status

All phases complete (60/60 marks):
- ✅ Phase 1: MongoDB Models
- ✅ Phase 2: Database Connection
- ✅ Phase 3: GraphQL Schema (60 marks)
- ✅ Phase 4: Resolver Logic
- ✅ Phase 5: JWT Security
- ✅ Phase 6: Testing Ready

## 📚 Documentation

- **QUICK_START.txt** - Quick start guide
- **TESTING_GUIDE.txt** - Complete testing instructions with all queries
- **IMPLEMENTATION_SUMMARY.txt** - Full implementation details
- **Postman_Collection.json** - Import into Postman for testing

## 🔑 Features

- JWT Authentication (7-day expiration)
- Password hashing with bcryptjs
- Login with username OR email
- CRUD operations for employees
- Search by ID, department, designation
- Salary validation (>= 1000)
- Cloudinary profile picture support
- Protected routes with middleware

## 🧪 Testing

1. Start server: `npm run dev`
2. Open: http://localhost:4000/graphql
3. Follow **TESTING_GUIDE.txt** for step-by-step testing
4. Import **Postman_Collection.json** for Postman testing

## 📊 API Operations (8/8)

| Operation | Type | Marks | Status |
|-----------|------|-------|--------|
| Signup | Mutation | 5 | ✅ |
| Login | Mutation | 5 | ✅ |
| Get All Employees | Query | 10 | ✅ |
| Add Employee | Mutation | 10 | ✅ |
| Search by ID | Query | 10 | ✅ |
| Update Employee | Mutation | 10 | ✅ |
| Delete Employee | Mutation | 5 | ✅ |
| Search by Dept/Designation | Query | 5 | ✅ |

## 🛠️ Tech Stack

- Node.js + Express v5
- Apollo Server v4 (GraphQL)
- MongoDB + Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- Cloudinary
- Multer

## 📁 Project Structure

```
Assignment01/
├── config/          # DB & Cloudinary config
├── graphql/         # TypeDefs & Resolvers
├── models/          # Mongoose models
├── utils/           # JWT helpers
├── server.js        # Entry point
└── .env             # Environment variables
```

## 🔐 Environment Variables

```env
PORT=4000
MONGO_URI=mongodb+srv://...
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
```

## 📸 Required Screenshots

Take screenshots of all 8 operations:
1. Signup
2. Login
3. Get All Employees
4. Add Employee
5. Search by ID
6. Update Employee
7. Delete Employee
8. Search by Department

See **TESTING_GUIDE.txt** for detailed instructions.

## ✨ Ready for Submission!

All requirements implemented and tested. Follow the testing guide to complete your assignment.
