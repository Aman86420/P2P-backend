# 🎥 Backend Demo Video Script

**Estimated Duration:** 8-10 minutes  
**Tools Needed:** Postman or Browser + Terminal

---

## 📝 Demo Structure

### Part 1: Project Overview (2 mins)
### Part 2: Setup & Configuration (1 min)
### Part 3: Database Seeding (1 min)
### Part 4: API Testing (5-6 mins)

---

## 🎬 PART 1: PROJECT OVERVIEW (2 minutes)

### 1.1 Introduction
**Say:**
> "Hello! Today I'm demonstrating a production-style backend API for a fintech P2P wallet application. This backend was built as part of a backend developer assignment and showcases authentication, security, and atomic transactions."

### 1.2 Tech Stack
**Show:** `package.json`
**Say:**
> "The tech stack includes Node.js with Express, MongoDB with Mongoose for the database, JWT for authentication, and bcrypt for password hashing - all as required by the assignment."

### 1.3 Project Structure
**Show:** File explorer with `src/` folder expanded
**Say:**
> "The project follows a clean MVC architecture with clear separation:
> - **config/** for database connection and seeding
> - **models/** for User and Transaction schemas
> - **controllers/** for business logic
> - **routes/** for API endpoints
> - **middleware/** for JWT authentication"

### 1.4 Key Features Highlight
**Show:** `README.md` (scroll to features section)
**Say:**
> "The key features are:
> 1. JWT authentication with 1-hour token expiry
> 2. Atomic money transfers using MongoDB sessions
> 3. Dual transaction records for sender and receiver
> 4. ACID-compliant database operations with automatic rollback on failure"

---

## 🎬 PART 2: SETUP & CONFIGURATION (1 minute)

### 2.1 Environment Variables
**Show:** `.env.example`
**Say:**
> "The project uses environment variables for configuration. Here's the template showing required variables: MongoDB URI, JWT secret, port, and token expiry."

### 2.2 Dependencies
**Terminal:**
```bash
npm install
```
**Say:**
> "All dependencies are already installed. The project includes Express, Mongoose, JWT, bcrypt, and CORS for frontend integration."

---

## 🎬 PART 3: DATABASE SEEDING (1 minute)

### 3.1 Run Seed Script
**Terminal:**
```bash
npm run seed
```

**Say:**
> "I'm seeding the database with 3 test users and sample transactions. Watch the output..."

**Wait for output to show:**
- ✅ MongoDB Connected
- ✅ Seeded 3 users
- ✅ Seeded 6 transactions
- User credentials displayed

**Say:**
> "Perfect! We now have 3 users: user@example.com, alice@example.com, and bob@example.com - each with different balances and transaction histories."

---

## 🎬 PART 4: API TESTING (5-6 minutes)

### 4.1 Start Server
**Terminal:**
```bash
npm start
```

**Say:**
> "Let me start the server... and there we go! The API is running on port 5000."

**Show the console output:**
- 🚀 Server running on port 5000
- ✅ MongoDB Connected

---

### 4.2 Health Check Endpoint
**Postman/Browser:** `GET http://localhost:5000/api/health`

**Say:**
> "First, let's verify the server is running with the health check endpoint."

**Show response:**
```json
{
  "success": true,
  "message": "P2P Wallet API is running",
  "timestamp": "..."
}
```

---

### 4.3 Authentication (Login)
**Postman:** `POST http://localhost:5000/api/auth/login`

**Headers:**
```
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Say:**
> "Now let's authenticate. I'm sending a POST request to /api/auth/login with email and password..."

**Show response:**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGc...",
    "user": {
      "_id": "...",
      "email": "user@example.com",
      "balance": 1200
    }
  }
}
```

**Say:**
> "Perfect! We received a JWT token and user details. Notice the password is NOT returned - it's always excluded for security. The token expires in 1 hour as per fintech standards."

**Action:** Copy the token for next requests

---

### 4.4 Get User Profile (Protected Route)
**Postman:** `GET http://localhost:5000/api/user/profile`

**Headers:**
```
Authorization: Bearer <PASTE_TOKEN_HERE>
```

**Say:**
> "This is a protected route. I'm including the JWT token in the Authorization header using Bearer scheme..."

**Show response:**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "email": "user@example.com",
    "balance": 1200,
    "createdAt": "..."
  }
}
```

**Say:**
> "Great! The middleware validated the token and returned the user profile with current balance."

---

### 4.5 Test Invalid Token (Security)
**Postman:** `GET http://localhost:5000/api/user/profile`

**Headers:**
```
Authorization: Bearer invalid_token_123
```

**Say:**
> "Let's test security. What happens with an invalid token?"

**Show response:**
```json
{
  "success": false,
  "message": "Invalid authentication token. Please log in again."
}
```

**Say:**
> "As expected, access is denied. The middleware properly validates all tokens."

**Action:** Restore valid token for next requests

---

### 4.6 Get Transaction History
**Postman:** `GET http://localhost:5000/api/transactions`

**Headers:**
```
Authorization: Bearer <VALID_TOKEN>
```

**Say:**
> "Now let's fetch the transaction history for this user..."

**Show response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "amount": 200,
      "type": "sent",
      "senderEmail": "user@example.com",
      "receiverEmail": "alice@example.com",
      "date": "...",
      "status": "Completed"
    },
    {
      "_id": "...",
      "amount": 450,
      "type": "received",
      "senderEmail": "bob@example.com",
      "receiverEmail": "user@example.com",
      "date": "...",
      "status": "Completed"
    }
  ]
}
```

**Say:**
> "We can see the user's complete transaction history - both sent and received transactions. Each transfer creates TWO records: one for the sender showing 'sent' and one for the receiver showing 'received'. This matches real banking systems."

---

### 4.7 Money Transfer (Successful)
**Postman:** `POST http://localhost:5000/api/transfer`

**Headers:**
```
Authorization: Bearer <VALID_TOKEN>
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "receiverEmail": "alice@example.com",
  "amount": 100
}
```

**Say:**
> "Now for the most critical feature - the atomic money transfer. I'm transferring $100 to Alice. Watch the terminal for real-time logging..."

**Show terminal output:**
```
✅ ATOMIC Transfer successful: {
  from: 'user@example.com',
  to: 'alice@example.com',
  amount: 100,
  senderNewBalance: 1100,
  receiverNewBalance: 950
}
```

**Show response:**
```json
{
  "success": true,
  "data": {
    "transaction": {
      "_id": "...",
      "amount": 100,
      "type": "sent",
      "senderEmail": "user@example.com",
      "receiverEmail": "alice@example.com",
      "date": "...",
      "status": "Completed"
    },
    "newBalance": 1100
  },
  "message": "Transfer successful"
}
```

**Say:**
> "Success! The transfer was executed atomically. Notice:
> 1. My balance decreased from $1200 to $1100
> 2. A transaction record was created
> 3. This all happened within a MongoDB session - if ANY step failed, everything would rollback"

---

### 4.8 Verify Profile Updated
**Postman:** `GET http://localhost:5000/api/user/profile`

**Say:**
> "Let's verify the balance was actually updated..."

**Show response:**
```json
{
  "success": true,
  "data": {
    "email": "user@example.com",
    "balance": 1100
  }
}
```

**Say:**
> "Perfect! Balance is now $1100, down from $1200."

---

### 4.9 Error Case 1: Insufficient Balance
**Postman:** `POST http://localhost:5000/api/transfer`

**Body (JSON):**
```json
{
  "receiverEmail": "alice@example.com",
  "amount": 999999
}
```

**Say:**
> "Let's test error handling. What if I try to transfer more money than I have?"

**Show response:**
```json
{
  "success": false,
  "message": "Insufficient balance"
}
```

**Say:**
> "The system prevents the transfer and returns a clear error message. No changes were made to the database."

---

### 4.10 Error Case 2: Non-existent Receiver
**Postman:** `POST http://localhost:5000/api/transfer`

**Body (JSON):**
```json
{
  "receiverEmail": "nonexistent@example.com",
  "amount": 50
}
```

**Say:**
> "What if the receiver doesn't exist?"

**Show response:**
```json
{
  "success": false,
  "message": "Receiver not found"
}
```

**Say:**
> "Again, the validation catches this before any database changes occur."

---

### 4.11 Error Case 3: Transfer to Self
**Postman:** `POST http://localhost:5000/api/transfer`

**Body (JSON):**
```json
{
  "receiverEmail": "user@example.com",
  "amount": 50
}
```

**Say:**
> "Can I transfer money to myself?"

**Show response:**
```json
{
  "success": false,
  "message": "Cannot transfer to yourself"
}
```

**Say:**
> "No - the system prevents this edge case as well."

---

### 4.12 Error Case 4: Invalid Amount
**Postman:** `POST http://localhost:5000/api/transfer`

**Body (JSON):**
```json
{
  "receiverEmail": "alice@example.com",
  "amount": -50
}
```

**Say:**
> "What about negative amounts?"

**Show response:**
```json
{
  "success": false,
  "message": "Amount must be greater than 0"
}
```

**Say:**
> "Validation prevents that too. All edge cases are covered."

---

### 4.13 Verify Transaction History Updated
**Postman:** `GET http://localhost:5000/api/transactions`

**Say:**
> "Finally, let's check if our successful transfer appears in the history..."

**Show response showing the new transaction at the top**

**Say:**
> "There it is! The $100 transfer to Alice is now in our transaction history with type 'sent' and status 'Completed'."

---

## 🎬 CLOSING (30 seconds)

### Show: Code Structure
**Open:** `src/controllers/transaction.controller.js`

**Say:**
> "Let me quickly show you the atomic transaction code. Here you can see:
> 1. We start a MongoDB session
> 2. Begin a transaction
> 3. All database operations use the session
> 4. If successful, we commit
> 5. If any error occurs, we abort and rollback
> 
> This ensures ACID compliance - critical for fintech applications."

### Final Summary
**Say:**
> "To summarize, this backend demonstrates:
> 
> ✅ JWT authentication with proper security
> ✅ Protected routes with middleware
> ✅ Atomic money transfers with rollback on failure
> ✅ Comprehensive input validation
> ✅ Clean MVC architecture
> ✅ RESTful API design
> ✅ Production-ready code quality
> 
> All requirements for a fintech backend developer assignment are met. Thank you for watching!"

---

## 📋 Pre-Recording Checklist

Before you start recording:

- [ ] MongoDB is running with replica set enabled
- [ ] Database is seeded (`npm run seed`)
- [ ] Server is NOT running yet (start during demo)
- [ ] Postman collection is imported and ready
- [ ] Terminal is open and visible
- [ ] Code editor is open with key files
- [ ] Screen resolution set to 1920x1080 or 1280x720
- [ ] Close unnecessary applications
- [ ] Test microphone audio
- [ ] Prepare a glass of water 😊

---

## 🎯 Pro Tips for Recording

1. **Speak Clearly**: Pause briefly between sections
2. **Show, Don't Tell**: Let the responses speak for themselves
3. **Highlight Key Points**: Use mouse cursor to point at important JSON fields
4. **Terminal Visibility**: Keep terminal output visible during transfers
5. **Pacing**: Don't rush - give viewers time to read responses
6. **Mistakes**: If you make a mistake, pause, then continue (edit later)
7. **Energy**: Maintain enthusiasm - you're proud of this work!

---

## 🎬 Recording Software Recommendations

- **Windows**: OBS Studio (free) or Camtasia
- **Screen Resolution**: 1920x1080 at 30fps
- **Format**: MP4 (H.264 codec)
- **Audio**: Clear with no background noise

---

## ⏱️ Timing Breakdown

| Section | Time | Cumulative |
|---------|------|------------|
| Introduction & Structure | 2 min | 2 min |
| Setup & Seeding | 1 min | 3 min |
| Health Check | 30 sec | 3.5 min |
| Login | 1 min | 4.5 min |
| Profile (Protected) | 1 min | 5.5 min |
| Transaction History | 45 sec | 6.25 min |
| Successful Transfer | 1.5 min | 7.75 min |
| Error Cases (4 tests) | 2 min | 9.75 min |
| Code Walkthrough | 1 min | 10.75 min |
| Closing | 30 sec | 11.25 min |

**Target Duration:** 10-12 minutes

---

Good luck with your recording! 🎥🚀
