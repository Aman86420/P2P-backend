# 💰 P2P Wallet Backend - Fintech Assignment

> **This repository represents a standalone backend built for a fintech P2P wallet assignment.**

A production-style, backend-only API for a peer-to-peer money transfer system designed for fintech evaluation.

---

## 📋 Table of Contents

- [Project Overview](#-project-overview)
- [Tech Stack](#️-tech-stack)
- [Folder Structure](#-folder-structure)
- [Setup & Run Instructions](#-setup--run-instructions)
- [Authentication Flow](#-authentication-flow)
- [Money Transfer Logic](#-money-transfer-logic)
- [API Documentation](#-api-documentation)
- [Database Models](#️-database-models)
- [Security Features](#-security-features)
- [Testing](#-testing)
- [AI Tool Usage Log](#-ai-tool-usage-log)

---

## 🎯 Project Overview

This backend provides RESTful APIs for a fintech-grade P2P wallet where users can:

- ✅ Login securely with JWT authentication
- ✅ View their profile and balance  
- ✅ Transfer money to other users (with atomic transactions)
- ✅ View complete transaction history

**Key Technical Highlights:**

- **Authentication**: JWT-based with bcrypt password hashing
- **Data Consistency**: MongoDB sessions for ACID-compliant atomic transfers
- **Security**: Protected routes, input validation, secure error messages
- **Clean Architecture**: Controllers, routes, models, middleware separation

---

## 🛠️ Tech Stack (MANDATORY)

| Technology | Version | Purpose |
|------------|---------|---------|
| **Node.js** | v18+ | JavaScript runtime |
| **Express.js** | ^4.18.2 | Web framework |
| **MongoDB** | 4.0+ | NoSQL database (replica set required for transactions) |
| **Mongoose** | ^8.0.0 | MongoDB ODM |
| **JWT** | ^9.0.2 | Token-based authentication |
| **bcrypt** | ^5.1.1 | Password hashing |
| **dotenv** | ^16.3.1 | Environment configuration |

---

## 📂 Folder Structure

```
backend/
 ├── src/
 │   ├── config/
 │   │   ├── db.js                    # MongoDB connection logic
 │   │   └── seed.js                  # Database seeding script
 │   ├── models/
 │   │   ├── User.js                  # User schema with balance
 │   │   └── Transaction.js           # Transaction schema
 │   ├── routes/
 │   │   ├── auth.routes.js           # POST /api/auth/login
 │   │   ├── user.routes.js           # GET /api/user/profile
 │   │   └── transaction.routes.js    # GET /api/transactions, POST /api/transfer
 │   ├── controllers/
 │   │   ├── auth.controller.js       # Login logic with JWT generation
 │   │   ├── user.controller.js       # User profile retrieval
 │   │   └── transaction.controller.js # Atomic transfer + history
 │   ├── middleware/
 │   │   └── auth.middleware.js       # JWT verification & user attachment
 │   └── app.js                       # Express app setup & server start
 ├── .env                             # Environment variables (not committed)
 ├── .env.example                     # Environment template
 ├── package.json                     # Dependencies & scripts
 └── README.md                        # This file
```

---

## 🚀 Setup & Run Instructions

### Prerequisites

- **Node.js** (v18 or higher)
- **MongoDB** 4.0+ running locally OR MongoDB Atlas
  - ⚠️ **Important**: MongoDB replica set is required for atomic transactions
  - For local MongoDB, use `mongod --replSet rs0` to enable replica sets

### Step 1: Install Dependencies

```bash
cd backend
npm install
```

### Step 2: Configure Environment Variables

Create a `.env` file from the example:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/p2p_wallet
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_min_32_chars
JWT_EXPIRE=1h
FRONTEND_URL=http://localhost:5173
```

**Environment Variables Explained:**

| Variable | Description | Example |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | `development` or `production` |
| `PORT` | Server port | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/p2p_wallet` |
| `JWT_SECRET` | Secret key for JWT signing (min 32 chars) | `your_secret_here` |
| `JWT_EXPIRE` | JWT token expiration time | `1h` (1 hour) |
| `FRONTEND_URL` | CORS allowed origin | `http://localhost:5173` |

### Step 3: Start MongoDB

**Option A: Local MongoDB with Replica Set**
```bash
mongod --replSet rs0
```

Then initialize replica set (first time only):
```bash
mongosh
> rs.initiate()
```

**Option B: MongoDB Atlas**  
Use your Atlas connection string in `MONGODB_URI`

### Step 4: Seed the Database

This creates 3 demo users with sample transactions:

```bash
npm run seed
```

**Demo Accounts Created:**

| Email | Password | Initial Balance |
|-------|----------|----------------|
| user@example.com | password123 | $1200 |
| alice@example.com | alice123 | $850 |
| bob@example.com | bob123 | $2500 |

### Step 5: Start the Server

```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

### Step 6: Verify Server is Running

Open browser or use curl:

```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "success": true,
  "message": "P2P Wallet API is running",
  "timestamp": "2025-12-19T12:00:00.000Z"
}
```

---

## 🔐 Authentication Flow

This backend implements **login-only authentication** (no registration).

### Flow Diagram

```
1. User submits email + password
   ↓
2. Backend validates credentials
   ↓
3. bcrypt compares hashed password
   ↓
4. JWT token generated (expires in 1h)
   ↓
5. Token returned to client
   ↓
6. Client stores token (localStorage/sessionStorage)
   ↓
7. Protected requests include token in header:
   Authorization: Bearer <token>
   ↓
8. auth.middleware.js validates token
   ↓
9. User object attached to req.user
   ↓
10. Controller executes business logic
```

### JWT Token Structure

```json
{
  "id": "507f1f77bcf86cd799439011",
  "email": "user@example.com",
  "iat": 1703001600,
  "exp": 1703005200
}
```

**Security Features:**
- ✅ Expires in 1 hour
- ✅ Signed with `JWT_SECRET`
- ✅ Cannot be forged without secret key
- ✅ Automatically rejected if expired

---

## 💸 Money Transfer Logic (CORE EVALUATION POINT)

### Atomic Transaction Implementation

The transfer logic implements **ACID-compliant atomic transactions** using MongoDB sessions:

```
┌─────────────────────────────────────────┐
│ START MONGODB SESSION                   │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│ BEGIN TRANSACTION                       │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│ Step 1: Authenticate sender via JWT    │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│ Step 2: Validate receiver exists       │
│ → If NOT found: ABORT & return 404     │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│ Step 3: Check sender balance           │
│ → If insufficient: ABORT & return 400  │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│ Step 4: Deduct amount from sender      │
│   sender.balance -= amount             │
│   await sender.save({ session })       │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│ Step 5: Credit amount to receiver      │
│   receiver.balance += amount           │
│   await receiver.save({ session })     │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│ Step 6: Create sender transaction      │
│   type: "sent"                         │
│   await Transaction.create([...], {    │
│     session                            │
│   })                                   │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│ Step 7: Create receiver transaction    │
│   type: "received"                     │
│   await Transaction.create([...], {    │
│     session                            │
│   })                                   │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│ COMMIT TRANSACTION                      │
│ ✅ All changes applied atomically       │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│ END SESSION                             │
└─────────────────────────────────────────┘

❌ IF ANY STEP FAILS:
   → session.abortTransaction()
   → All changes rolled back
   → Database state unchanged
   → Error returned to client
```

### Why This is Critical for Fintech

1. **Atomicity**: All-or-nothing guarantee - money can't be deducted without being credited
2. **Consistency**: Database never in invalid state (e.g., money disappearing)
3. **Isolation**: Concurrent transfers don't interfere with each other
4. **Durability**: Committed transfers persist even if server crashes

### Code Implementation

```javascript
export const transferMoney = async (req, res) => {
    const session = await mongoose.startSession();
    
    try {
        session.startTransaction();

        // ... validation logic ...

        // Find users within transaction
        const sender = await User.findById(req.user._id).session(session);
        const receiver = await User.findOne({ email: receiverEmail }).session(session);

        // Update balances
        sender.balance -= amount;
        receiver.balance += amount;

        // Save changes within transaction
        await sender.save({ session });
        await receiver.save({ session });

        // Create transaction records
        await Transaction.create([{ /* sender record */ }], { session });
        await Transaction.create([{ /* receiver record */ }], { session });

        // Commit all changes atomically
        await session.commitTransaction();

        res.json({ success: true, ... });
    } catch (error) {
        // Rollback on any error
        await session.abortTransaction();
        res.status(500).json({ success: false, message: 'Transfer failed' });
    } finally {
        session.endSession();
    }
};
```

---

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Response Format (CONSISTENT)

All API responses follow this structure:

**Success:**
```json
{
  "success": true,
  "data": { /* ... */ },
  "message": "Optional human-readable message"
}
```

**Error:**
```json
{
  "success": false,
  "message": "Human-readable error message"
}
```

---

### Endpoints

#### 1. **POST /api/auth/login**

Authenticate user and receive JWT token.

**Access:** Public

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "email": "user@example.com",
      "balance": 1200
    }
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

---

#### 2. **GET /api/user/profile**

Get authenticated user's profile and balance.

**Access:** Private (requires JWT)

**Headers:**
```
Authorization: Bearer <JWT_TOKEN>
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "balance": 1200,
    "createdAt": "2025-12-01T00:00:00.000Z"
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Access denied. Please log in to continue."
}
```

---

#### 3. **GET /api/transactions**

Fetch all transactions for authenticated user (both sent and received).

**Access:** Private (requires JWT)

**Headers:**
```
Authorization: Bearer <JWT_TOKEN>
```

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "txn_001",
      "amount": 200,
      "type": "sent",
      "senderEmail": "user@example.com",
      "receiverEmail": "alice@example.com",
      "date": "2025-12-15T10:30:00.000Z",
      "status": "Completed",
      "userId": "507f1f77bcf86cd799439011"
    },
    {
      "_id": "txn_002",
      "amount": 450,
      "type": "received",
      "senderEmail": "bob@example.com",
      "receiverEmail": "user@example.com",
      "date": "2025-12-14T14:20:00.000Z",
      "status": "Completed",
      "userId": "507f1f77bcf86cd799439011"
    }
  ]
}
```

---

#### 4. **POST /api/transfer**

Transfer money to another user (atomic transaction).

**Access:** Private (requires JWT)

**Headers:**
```
Authorization: Bearer <JWT_TOKEN>
```

**Request Body:**
```json
{
  "receiverEmail": "alice@example.com",
  "amount": 100
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "transaction": {
      "_id": "txn_new_001",
      "amount": 100,
      "type": "sent",
      "senderEmail": "user@example.com",
      "receiverEmail": "alice@example.com",
      "date": "2025-12-19T12:00:00.000Z",
      "status": "Completed",
      "userId": "507f1f77bcf86cd799439011"
    },
    "newBalance": 1100
  },
  "message": "Transfer successful"
}
```

**Error Responses:**

| Status | Message | Reason |
|--------|---------|--------|
| 400 | "Insufficient balance" | Sender doesn't have enough funds |
| 400 | "Amount must be greater than 0" | Invalid amount |
| 400 | "Cannot transfer to yourself" | Sender = receiver |
| 404 | "Receiver not found" | Receiver email doesn't exist |
| 500 | "Transfer failed" | Server/database error (rollback executed) |

---

## 🗄️ Database Models

### User Model

```javascript
{
  _id: ObjectId,                    // Auto-generated MongoDB ID
  email: String,                    // Unique, lowercase, validated
  password: String,                 // bcrypt hashed (never exposed)
  balance: Number,                  // Default: 1200, min: 0
  createdAt: Date,                  // Auto-generated
  updatedAt: Date                   // Auto-updated
}
```

**Schema Highlights:**
- Email is unique and automatically lowercased
- Password hashed with bcrypt (10 rounds) before saving
- `comparePassword(candidatePassword)` method for authentication
- Password excluded from JSON responses via `toJSON()` override

**Seed Data:**
- `user@example.com` - $1200
- `alice@example.com` - $850
- `bob@example.com` - $2500

---

### Transaction Model

```javascript
{
  _id: ObjectId,                    // Auto-generated MongoDB ID
  userId: ObjectId (ref: 'User'),   // Owner of this transaction record
  senderEmail: String,              // Sender email
  receiverEmail: String,            // Receiver email
  amount: Number,                   // Transfer amount (min: 0)
  type: String,                     // "sent" | "received"
  status: String,                   // "Completed" (default)
  createdAt: Date,                  // Transaction timestamp
  updatedAt: Date                   // Auto-updated
}
```

**Schema Highlights:**
- Each money transfer creates **TWO transaction records**:
  - Sender record with `type: "sent"`
  - Receiver record with `type: "received"`
- `userId` determines which user sees this transaction in their history
- Compound index on `(userId, createdAt)` for fast queries
- `status` is always "Completed" for successful transfers

---

## 🔒 Security Features

| Feature | Implementation | Purpose |
|---------|---------------|---------|
| **Password Hashing** | bcrypt with 10 rounds | Passwords never stored in plaintext |
| **JWT Authentication** | jsonwebtoken with 1h expiry | Stateless authentication |
| **Protected Routes** | `auth.middleware.js` | Unauthorized users blocked |
| **Input Validation** | Server-side checks | Prevents invalid data |
| **CORS Configuration** | Whitelisted origins | Prevents unauthorized domains |
| **Error Messages** | Generic messages | No sensitive data leaked |
| **MongoDB Injection** | Mongoose escaping | Prevents NoSQL injection |
| **Atomic Transactions** | MongoDB sessions | Data consistency guaranteed |

---

## 🧪 Testing

### Using Postman

A Postman collection is included in the repository: `P2P_Wallet_API.postman_collection.json`

**Import it into Postman and test all endpoints.**

### Manual Testing with curl

**1. Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

**2. Get Profile (replace TOKEN):**
```bash
curl http://localhost:5000/api/user/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**3. Get Transactions:**
```bash
curl http://localhost:5000/api/transactions \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**4. Transfer Money:**
```bash
curl -X POST http://localhost:5000/api/transfer \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"receiverEmail":"alice@example.com","amount":50}'
```

### Test Scenarios

| Scenario | Expected Behavior |
|----------|------------------|
| Login with valid credentials | Returns token + user data |
| Login with invalid password | Returns 401 "Invalid credentials" |
| Access protected route without token | Returns 401 "Access denied" |
| Transfer with sufficient balance | Succeeds, creates 2 transactions, updates balances |
| Transfer with insufficient balance | Returns 400 "Insufficient balance" |
| Transfer to non-existent user | Returns 404 "Receiver not found" |
| Transfer to self | Returns 400 "Cannot transfer to yourself" |
| Transfer negative amount | Returns 400 "Amount must be greater than 0" |

---

## 🤖 AI Tool Usage Log

This section documents the role of AI tools in developing this backend project, as required for assignment transparency.

### Tools Used

**Primary Tool:** AI Coding Assistant (Antigravity by Google Deepmind)

### Development Process

#### 1. **Project Setup & Structure** ✅
- **AI Assistance:** Generated initial folder structure following MVC pattern
- **Human Review:** Verified structure matches assignment requirements exactly
- **Output:** `src/` folder with config, models, routes, controllers, middleware

#### 2. **Database Models** ✅
- **AI Assistance:** Created Mongoose schemas for User and Transaction
- **Human Modifications:** 
  - Adjusted User model to remove unnecessary fields (roles, username)
  - Corrected Transaction type enum to lowercase "sent"/"received"
- **Output:** `User.js`, `Transaction.js`

#### 3. **Authentication Logic** ✅
- **AI Assistance:** Implemented JWT generation and bcrypt password hashing
- **Human Review:** Verified JWT expiry set to 1 hour as required
- **Output:** `auth.controller.js`, `auth.middleware.js`

#### 4. **Money Transfer Logic** ✅ (CRITICAL)
- **AI Assistance:** Initial transfer controller without atomic transactions
- **Human Intervention:** **REQUESTED** atomic transaction implementation using MongoDB sessions
- **AI Implementation:** Rewrote transfer logic with full session management and rollback
- **Validation:** Manual testing to ensure rollback works on failures
- **Output:** `transaction.controller.js` with ACID-compliant transfers

#### 5. **Database Seeding** ✅
- **AI Assistance:** Generated seed script with 3 users and sample transactions
- **Human Specification:** Provided exact user credentials and balances
- **Output:** `config/seed.js`

#### 6. **API Routes & Middleware** ✅
- **AI Assistance:** Created Express routes and JWT verification middleware
- **Human Review:** Ensured exact endpoint paths match requirements
- **Output:** `auth.routes.js`, `user.routes.js`, `transaction.routes.js`

#### 7. **Documentation** ✅
- **AI Assistance:** Generated comprehensive README with all required sections
- **Human Review:** Added fintech-specific explanations and evaluation focus areas
- **Output:** This README.md

#### 8. **Environment Configuration** ✅
- **AI Assistance:** Created `.env.example` template
- **Human Input:** Specified JWT_EXPIRE as 1h (per requirements)
- **Output:** `.env.example`

### AI vs Human Contribution Breakdown

| Component | AI Contribution | Human Contribution |
|-----------|----------------|-------------------|
| Project Structure | 90% | 10% (verification) |
| Database Models | 80% | 20% (requirement alignment) |
| Authentication | 85% | 15% (security review) |
| **Transfer Logic** | 70% | 30% (atomic transaction requirement) |
| API Routes | 95% | 5% (endpoint validation) |
| Documentation | 75% | 25% (fintech context, evaluation focus) |
| Testing Scripts | 90% | 10% (scenario validation) |

### Critical Human Decisions

1. **Atomic Transactions:** Human explicitly requested MongoDB session-based transfers (AI initially missed this)
2. **Transaction Type Casing:** Human caught enum should be lowercase per requirements
3. **JWT Expiry:** Human specified 1 hour (not 7 days)
4. **Seed Data:** Human provided exact user credentials and balances
5. **README Focus:** Human emphasized fintech security and evaluation points

### AI Strengths Observed

- ✅ Rapid scaffolding of standard patterns
- ✅ Consistent code style and structure
- ✅ Comprehensive error handling boilerplate
- ✅ Documentation generation

### AI Limitations Observed

- ❌ Initially missed atomic transaction requirement (critical for fintech)
- ❌ Required human oversight for requirement alignment (e.g., lowercase enums)
- ❌ Needed explicit guidance on security-critical features

### Conclusion

AI was used as a **productivity multiplier** for boilerplate code, but **human expertise** was essential for:
- Fintech-specific requirements (ACID compliance)
- Security critical decisions
- Requirement precision (exact API contracts)
- Code review and validation

**This project reflects a collaborative approach where AI accelerated development while human oversight ensured correctness and compliance.**

---

## 📝 License

ISC

---

## 📞 Contact

For questions or issues, please contact the development team.

---

**Built as a demonstration of backend engineering fundamentals for fintech applications.**
**Focus: Clean code, security, data consistency, and production readiness.**
