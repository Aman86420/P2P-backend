# 📬 Postman Demo Sequence

Quick reference for demo video recording.

---

## Setup

1. Import `P2P_Wallet_API.postman_collection.json` into Postman
2. Create environment variable: `{{base_url}}` = `http://localhost:5000`
3. Create environment variable: `{{token}}` = (will be set after login)

---

## Test Sequence

### ✅ 1. Health Check
```
GET {{base_url}}/api/health
```
**Expected:** Status 200, "P2P Wallet API is running"

---

### ✅ 2. Login
```
POST {{base_url}}/api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```
**Expected:** Token + user data (balance: 1200)
**Action:** Copy token to environment variable

---

### ✅ 3. Get Profile (Protected)
```
GET {{base_url}}/api/user/profile
Authorization: Bearer {{token}}
```
**Expected:** User profile with balance 1200

---

### ❌ 4. Test Invalid Token
```
GET {{base_url}}/api/user/profile
Authorization: Bearer invalid_token_123
```
**Expected:** 401 "Invalid authentication token"

---

### ✅ 5. Get Transactions
```
GET {{base_url}}/api/transactions
Authorization: Bearer {{token}}
```
**Expected:** Array of transactions (sent + received)

---

### ✅ 6. Successful Transfer
```
POST {{base_url}}/api/transfer
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "receiverEmail": "alice@example.com",
  "amount": 100
}
```
**Expected:** 
- Status 200
- New balance: 1100
- Transaction created
- Watch terminal for "✅ ATOMIC Transfer successful"

---

### ✅ 7. Verify Balance Updated
```
GET {{base_url}}/api/user/profile
Authorization: Bearer {{token}}
```
**Expected:** Balance now 1100 (was 1200)

---

### ❌ 8. Error: Insufficient Balance
```
POST {{base_url}}/api/transfer
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "receiverEmail": "alice@example.com",
  "amount": 999999
}
```
**Expected:** 400 "Insufficient balance"

---

### ❌ 9. Error: Receiver Not Found
```
POST {{base_url}}/api/transfer
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "receiverEmail": "nonexistent@example.com",
  "amount": 50
}
```
**Expected:** 404 "Receiver not found"

---

### ❌ 10. Error: Transfer to Self
```
POST {{base_url}}/api/transfer
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "receiverEmail": "user@example.com",
  "amount": 50
}
```
**Expected:** 400 "Cannot transfer to yourself"

---

### ❌ 11. Error: Invalid Amount
```
POST {{base_url}}/api/transfer
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "receiverEmail": "alice@example.com",
  "amount": -50
}
```
**Expected:** 400 "Amount must be greater than 0"

---

### ❌ 12. Error: Missing Token
```
GET {{base_url}}/api/user/profile
(No Authorization header)
```
**Expected:** 401 "Access denied. Please log in to continue."

---

### ✅ 13. Verify Final Transaction History
```
GET {{base_url}}/api/transactions
Authorization: Bearer {{token}}
```
**Expected:** New transfer to alice@example.com appears in history

---

## Summary

**Total Tests:** 13  
**Successful Operations:** ✅ (8)  
**Error Validations:** ❌ (5)  

**Demonstrates:**
- Authentication & Authorization
- Protected routes
- Atomic transfers
- Comprehensive error handling
- Input validation
- Security best practices
