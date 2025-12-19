# 🌐 P2P Wallet Backend - API Endpoints

**Base URL:** `http://localhost:5000/api`

---

## 📋 TABLE OF CONTENTS

1. [Public Endpoints](#public-endpoints)
2. [Protected Endpoints](#protected-endpoints)
3. [Request/Response Examples](#request-response-examples)

---

## 🌍 PUBLIC ENDPOINTS

These endpoints do not require authentication.

### 1. Health Check

**GET** `/api/health`

**Description:** Check if the API server is running

**Headers:** None required

**Response:**
```json
{
  "success": true,
  "message": "P2P Wallet API is running",
  "timestamp": "2025-12-19T10:14:20.714Z"
}
```

**Status Codes:**
- `200` - Server is running

---

### 2. User Login

**POST** `/api/auth/login`

**Description:** Authenticate user and receive JWT token

**Headers:**
```
Content-Type: application/json
```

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
      "_id": "694526270c0b85fac077f4d8",
      "email": "user@example.com",
      "balance": 1200
    }
  }
}
```

**Error Responses:**
- `400` - Missing email or password
  ```json
  {
    "success": false,
    "message": "Please provide email and password"
  }
  ```
- `401` - Invalid credentials
  ```json
  {
    "success": false,
    "message": "Invalid credentials"
  }
  ```
- `500` - Server error
  ```json
  {
    "success": false,
    "message": "Server error"
  }
  ```

---

## 🔒 PROTECTED ENDPOINTS

These endpoints require a valid JWT token in the Authorization header.

**Required Header:**
```
Authorization: Bearer <your-jwt-token>
```

---

### 3. Get User Profile

**GET** `/api/user/profile`

**Description:** Get current logged-in user's profile information

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "694526270c0b85fac077f4d8",
    "email": "user@example.com",
    "balance": 1200,
    "createdAt": "2025-12-19T10:17:11.000Z",
    "updatedAt": "2025-12-19T10:17:11.000Z"
  }
}
```

**Error Responses:**
- `401` - No token provided
  ```json
  {
    "success": false,
    "message": "No token provided"
  }
  ```
- `401` - Invalid or expired token
  ```json
  {
    "success": false,
    "message": "Invalid token"
  }
  ```
- `404` - User not found
  ```json
  {
    "success": false,
    "message": "User not found"
  }
  ```

---

### 4. Get Transaction History

**GET** `/api/transactions`

**Description:** Get all transactions for the logged-in user

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "694526270c0b85fac077f4db",
      "amount": 200,
      "type": "Received",
      "senderEmail": "user@example.com",
      "receiverEmail": "alice@example.com",
      "date": "2025-12-15T10:30:00.000Z",
      "status": "Completed",
      "userId": "694526270c0b85fac077f4d9"
    },
    {
      "_id": "694526270c0b85fac077f4dc",
      "amount": 450,
      "type": "Received",
      "senderEmail": "bob@example.com",
      "receiverEmail": "user@example.com",
      "date": "2025-12-14T14:20:00.000Z",
      "status": "Completed",
      "userId": "694526270c0b85fac077f4d8"
    }
  ]
}
```

**Error Responses:**
- `401` - Unauthorized (invalid/missing token)
- `500` - Server error

---

### 5. Transfer Money

**POST** `/api/transfer`

**Description:** Transfer money to another user

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "receiverEmail": "bob@example.com",
  "amount": 100
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "transaction": {
      "_id": "694526270c0b85fac077f4dd",
      "amount": 100,
      "type": "Sent",
      "senderEmail": "user@example.com",
      "receiverEmail": "bob@example.com",
      "date": "2025-12-19T10:49:00.000Z",
      "status": "Completed",
      "userId": "694526270c0b85fac077f4d8"
    },
    "newBalance": 1100
  },
  "message": "Transfer successful"
}
```

**Error Responses:**
- `400` - Missing required fields
  ```json
  {
    "success": false,
    "message": "Please provide receiver email and amount"
  }
  ```
- `400` - Invalid amount
  ```json
  {
    "success": false,
    "message": "Amount must be greater than 0"
  }
  ```
- `400` - Cannot transfer to self
  ```json
  {
    "success": false,
    "message": "Cannot transfer to yourself"
  }
  ```
- `400` - Insufficient balance
  ```json
  {
    "success": false,
    "message": "Insufficient balance"
  }
  ```
- `404` - Receiver not found
  ```json
  {
    "success": false,
    "message": "Receiver not found"
  }
  ```
- `401` - Unauthorized
- `500` - Transfer failed (server error)

---

## 📝 REQUEST/RESPONSE EXAMPLES

### Example 1: Complete Login Flow

**Step 1: Login**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NDUyNjI3MGMwYjg1ZmFjMDc3ZjRkOCIsImlhdCI6MTczNDYxMjIzNSwiZXhwIjoxNzM1MjE3MDM1fQ.xyz123",
    "user": {
      "_id": "694526270c0b85fac077f4d8",
      "email": "user@example.com",
      "balance": 1200
    }
  }
}
```

**Step 2: Use Token to Get Profile**
```bash
curl -X GET http://localhost:5000/api/user/profile \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

### Example 2: Transfer Money

```bash
curl -X POST http://localhost:5000/api/transfer \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your-token>" \
  -d '{
    "receiverEmail": "bob@example.com",
    "amount": 100
  }'
```

---

### Example 3: PowerShell Requests

**Login:**
```powershell
$response = Invoke-RestMethod -Uri http://localhost:5000/api/auth/login `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"email":"user@example.com","password":"password123"}'

$token = $response.data.token
```

**Get Profile:**
```powershell
Invoke-RestMethod -Uri http://localhost:5000/api/user/profile `
  -Method GET `
  -Headers @{"Authorization"="Bearer $token"}
```

**Transfer Money:**
```powershell
Invoke-RestMethod -Uri http://localhost:5000/api/transfer `
  -Method POST `
  -ContentType "application/json" `
  -Headers @{"Authorization"="Bearer $token"} `
  -Body '{"receiverEmail":"bob@example.com","amount":100}'
```

---

## 🔑 Authentication Details

- **Type:** JWT (JSON Web Token)
- **Header Format:** `Authorization: Bearer <token>`
- **Token Location:** Returned in login response under `data.token`
- **Token Expiration:** Configured in `.env` file (JWT_EXPIRE)
- **Token Contains:** User ID (`id` field)

---

## 📊 Response Format

All responses follow this format:

**Success:**
```json
{
  "success": true,
  "data": { /* response data */ },
  "message": "Optional success message"
}
```

**Error:**
```json
{
  "success": false,
  "message": "Error description"
}
```

---

## 🧪 Available Test Users

| Email | Password | Initial Balance |
|-------|----------|-----------------|
| user@example.com | password123 | $1,200 |
| alice@example.com | alice123 | $800 |
| bob@example.com | bob123 | $2,550 |

---

## 🚀 Quick Testing

Use the Postman collection provided:
```
c:\ass\backend\P2P_Wallet_API.postman_collection.json
```

Or use the test scripts:
```bash
# Simple test
node test-api.js

# Comprehensive test
node test-comprehensive.js

# Check database
node check-database.js
```

---

## 📌 Summary

| Endpoint | Method | Auth Required | Description |
|----------|--------|---------------|-------------|
| `/api/health` | GET | No | Server health check |
| `/api/auth/login` | POST | No | User login |
| `/api/user/profile` | GET | Yes | Get user profile |
| `/api/transactions` | GET | Yes | Get transaction history |
| `/api/transfer` | POST | Yes | Transfer money |

**Total Endpoints:** 5

---

**Base URL:** `http://localhost:5000/api`  
**Documentation Generated:** December 19, 2025
