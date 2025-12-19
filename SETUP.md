# 🚀 Quick Setup Guide for Evaluators

This is a **5-minute setup guide** to get the P2P Wallet Backend running locally.

---

## Prerequisites

- **Node.js** v18+ installed
- **MongoDB** 4.0+ installed and running
  - ⚠️ **IMPORTANT**: Replica set must be enabled for atomic transactions

---

## Setup Steps

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment

Copy the example environment file:

```bash
cp .env.example .env
```

**For quick testing**, the default `.env` values work with local MongoDB.

**If you already have `.env` configured**, skip this step.

### 3. Start MongoDB with Replica Set

**Windows:**
```bash
mongod --replSet rs0
```

**Then in another terminal, initialize replica set (first time only):**
```bash
mongosh
> rs.initiate()
> exit
```

**macOS/Linux:**
```bash
mongod --replSet rs0
```

**Or use MongoDB Atlas** (cloud):
- Update `MONGODB_URI` in `.env` with your Atlas connection string

### 4. Validate Setup (Optional but Recommended)

```bash
npm run validate
```

This checks:
- Environment variables
- MongoDB connection
- Database models
- JWT configuration

### 5. Seed Database

```bash
npm run seed
```

This creates 3 test users:

| Email | Password | Balance |
|-------|----------|---------|
| user@example.com | password123 | $1200 |
| alice@example.com | alice123 | $850 |
| bob@example.com | bob123 | $2500 |

### 6. Start Server

```bash
npm start
```

or for development with auto-reload:

```bash
npm run dev
```

Server runs on: **http://localhost:5000**

### 7. Verify Server

Open: http://localhost:5000/api/health

Expected response:
```json
{
  "success": true,
  "message": "P2P Wallet API is running",
  "timestamp": "2025-12-19T12:00:00.000Z"
}
```

---

## Testing the API

### Option 1: Use Postman Collection

Import `P2P_Wallet_API.postman_collection.json` into Postman and test all endpoints.

### Option 2: Use curl

**1. Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"user@example.com\",\"password\":\"password123\"}"
```

**Copy the token from the response.**

**2. Get Profile:**
```bash
curl http://localhost:5000/api/user/profile \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**3. Transfer Money:**
```bash
curl -X POST http://localhost:5000/api/transfer \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d "{\"receiverEmail\":\"alice@example.com\",\"amount\":50}"
```

---

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/login` | No | Login and get JWT |
| GET | `/api/user/profile` | Yes | Get user profile |
| GET | `/api/transactions` | Yes | Get transaction history |
| POST | `/api/transfer` | Yes | Transfer money (atomic) |

**For detailed API documentation**, see [README.md](README.md#-api-documentation)

---

## Troubleshooting

### "MongoServerError: Transaction numbers are only allowed on a replica set member"

**Solution:** Start MongoDB with replica set enabled:
```bash
mongod --replSet rs0
```

Then initialize (first time only):
```bash
mongosh
> rs.initiate()
```

### "JWT_SECRET is not defined"

**Solution:** Make sure you have a `.env` file with:
```env
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_min_32_chars
```

### "MongoDB connection failed"

**Solution:**
1. Ensure MongoDB is running: `mongod --replSet rs0`
2. Check connection string in `.env`
3. For Atlas, whitelist your IP address

---

## Key Features to Evaluate

1. **JWT Authentication** (1 hour expiry)
2. **Atomic Transfers** (MongoDB sessions with rollback)
3. **Password Security** (bcrypt hashing)
4. **API Design** (consistent response format)
5. **Error Handling** (meaningful messages)
6. **Code Structure** (MVC pattern)

---

**For full documentation**, see [README.md](README.md)
