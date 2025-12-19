# 🎯 Quick Demo Cue Cards

Print this or keep on second monitor for quick reference during recording.

---

## 🎬 SCENE 1: INTRO (2 min)
```
"Hello! Backend API for fintech P2P wallet"
→ Show package.json (tech stack)
→ Show folder structure (MVC)
→ Show README features
"Key: JWT auth, atomic transfers, ACID compliance"
```

---

## 🎬 SCENE 2: SETUP (1 min)
```
"Environment configured in .env.example"
→ Terminal: npm run seed
"3 users seeded: user@, alice@, bob@"
```

---

## 🎬 SCENE 3: START (30 sec)
```
→ Terminal: npm start
"Server running on port 5000, MongoDB connected"
```

---

## 🎬 SCENE 4: HEALTH (30 sec)
```
→ Postman: GET /api/health
"API is running and healthy"
```

---

## 🎬 SCENE 5: LOGIN (1 min)
```
→ Postman: POST /api/auth/login
Body: user@example.com / password123
"JWT token received, expires in 1 hour"
→ Copy token
```

---

## 🎬 SCENE 6: PROFILE (1 min)
```
→ Postman: GET /api/user/profile (with token)
"Protected route, balance $1200"

→ Change token to "invalid_token_123"
"Access denied - middleware works"

→ Restore valid token
```

---

## 🎬 SCENE 7: HISTORY (45 sec)
```
→ Postman: GET /api/transactions
"Sent and received transactions shown"
"Dual records match banking systems"
```

---

## 🎬 SCENE 8: TRANSFER (2 min)
```
→ Postman: POST /api/transfer
Body: alice@example.com, $100
→ Watch terminal: "✅ ATOMIC Transfer successful"
"Balance: $1200 → $1100"
"Transaction created in MongoDB session"

→ GET /api/user/profile
"Verify balance now $1100"
```

---

## 🎬 SCENE 9: ERRORS (2 min)
```
"Testing edge cases..."

1. Amount: 999999
   "Insufficient balance ✓"

2. Receiver: nonexistent@example.com
   "Receiver not found ✓"

3. Receiver: user@example.com
   "Cannot transfer to yourself ✓"

4. Amount: -50
   "Amount must be greater than 0 ✓"

"All validations working!"
```

---

## 🎬 SCENE 10: CODE (1 min)
```
→ Open: transaction.controller.js
"MongoDB session for atomicity"
"All ops use session"
"Commit if success, abort if error"
"ACID compliance for fintech"
```

---

## 🎬 SCENE 11: CLOSING (30 sec)
```
"Summary:
✅ JWT authentication
✅ Protected routes  
✅ Atomic transfers with rollback
✅ Input validation
✅ Clean MVC architecture
✅ Production-ready
Thank you!"
```

---

## 🔑 Key Phrases to Use

- "production-style backend"
- "fintech-grade security"
- "ACID-compliant atomic transactions"
- "automatic rollback on failure"
- "MongoDB sessions"
- "comprehensive error handling"
- "clean MVC architecture"
- "assignment requirements met"

---

## ⚠️ Things to Avoid Saying

- "This is just a simple project"
- "I'm not sure if..."
- "Um, let me try..."
- "Oops, sorry"
- "This might not work but..."

Instead say:
- "This demonstrates..."
- "Now let's test..."
- "As you can see..."
- "This validates that..."

---

## 🎤 Voice Checklist

- [ ] Speaking clearly
- [ ] Not too fast
- [ ] Enthusiastic but professional
- [ ] Confident in explanations
- [ ] Pausing after showing responses

---

**Print this page and keep it visible while recording!**
