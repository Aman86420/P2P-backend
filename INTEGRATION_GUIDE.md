# 🔌 Backend Integration Guide

## Quick Start

Your P2P Wallet backend is now ready! Follow these steps to integrate it with your frontend.

---

## 📋 Pre-Flight Checklist

### 1. **Install MongoDB**

**Option A: Local MongoDB**
- Download from [mongodb.com/download](https://www.mongodb.com/try/download/community)
- Start MongoDB: `mongod`

**Option B: MongoDB Atlas (Cloud)**
- Create free cluster at [mongodb.com/atlas](https://www.mongodb.com/cloud/atlas)
- Update `.env` with connection string

---

### 2. **Start Backend**

```bash
cd backend

# Seed database with test users
npm run seed

# Start server
npm run dev
```

**Expected Output:**
```
✅ MongoDB Connected: localhost
📊 Database: p2p_wallet
🚀 Server running on port 5000
✨ P2P Wallet Backend is ready!
```

---

### 3. **Switch Frontend to Real Backend**

Open `p2p-wallet-frontend/src/api/api.js` and change:

```javascript
// Line 281
const USE_MOCK = false;  // Changed from true to false
```

That's it! Your frontend will now use the real backend.

---

## 🧪 Testing the Integration

### Test Users

| Email                 | Password     | Initial Balance |
|-----------------------|--------------|-----------------|
| user@example.com      | password123  | $1200           |
| alice@example.com     | alice123     | $850            |
| bob@example.com       | bob123       | $2500           |

---

### Test Flow

1. **Login**
   - Email: `user@example.com`
   - Password: `password123`
   - ✅ Should receive JWT token and redirect to dashboard

2. **View Dashboard**
   - ✅ Balance should show $1200
   - ✅ Should see existing transactions

3. **Transfer Money**
   - Send $100 to `alice@example.com`
   - ✅ Balance updates to $1100
   - ✅ Transaction appears in history
   - ✅ Alice's balance increases (login as alice to verify)

4. **Logout & Login as Another User**
   - Login as `alice@example.com` / `alice123`
   - ✅ Should see received $100 transaction

---

## 🔍 Troubleshooting

### Issue: Cannot connect to backend

**Check:**
- [ ] Backend server is running on port 5000
- [ ] MongoDB is running
- [ ] No firewall blocking port 5000
- [ ] Frontend `.env` has correct `VITE_API_URL` (if using env vars)

**Solution:**
```bash
# Terminal 1: Start MongoDB
mongod

# Terminal 2: Start Backend
cd backend
npm run dev

# Terminal 3: Start Frontend
cd p2p-wallet-frontend
npm run dev
```

---

### Issue: Database seeding failed

**Error:** `MongooseServerSelectionError`

**Solution:**
1. Ensure MongoDB is running: `mongod`
2. Check `.env` has correct `MONGODB_URI`
3. For MongoDB Atlas, whitelist your IP address

---

### Issue: Login returns 401

**Possible causes:**
- Wrong email/password
- Database not seeded
- Password hashing issue

**Solution:**
```bash
# Re-seed database
npm run seed
```

---

### Issue: CORS errors

**Error:** `Access-Control-Allow-Origin`

**Solution:**
Backend `.env` should match frontend URL:
```env
FRONTEND_URL=http://localhost:5173
```

---

## 🚀 Production Deployment

### Backend Deployment Options

1. **Railway** (Recommended for beginners)
   - Visit [railway.app](https://railway.app)
   - Connect GitHub repo
   - Add MongoDB plugin
   - Set environment variables
   - Deploy!

2. **Render**
   - Visit [render.com](https://render.com)
   - Create new Web Service
   - Connect to GitHub
   - Add MongoDB Atlas connection
   - Deploy

3. **Heroku**
   - Install Heroku CLI
   - `heroku create p2p-wallet-api`
   - Add MongoDB Atlas add-on
   - `git push heroku main`

---

### Environment Variables for Production

```env
NODE_ENV=production
PORT=5000
MONGODB_URI=<your_mongodb_atlas_connection_string>
JWT_SECRET=<generate_strong_random_string>
JWT_EXPIRE=7d
FRONTEND_URL=<your_deployed_frontend_url>
```

**Generate secure JWT_SECRET:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

### Update Frontend for Production

After deploying backend, update frontend:

```javascript
// api.js
const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://your-backend.railway.app/api';
```

Create `.env.production` in frontend:
```env
VITE_API_URL=https://your-backend-url.com/api
```

---

## 📊 Monitoring

### Health Check

```bash
curl http://localhost:5000/api/health
```

Response:
```json
{
  "success": true,
  "message": "P2P Wallet API is running",
  "timestamp": "2025-12-18T..."
}
```

---

### Database Check

```bash
# Connect to MongoDB shell
mongosh

# Use database
use p2p_wallet

# Count users
db.users.countDocuments()  // Should return 3

# View users
db.users.find().pretty()
```

---

## 🔐 Security Checklist (Production)

- [ ] Change `JWT_SECRET` to strong random string
- [ ] Use HTTPS
- [ ] Enable rate limiting
- [ ] Add request validation
- [ ] Set up logging
- [ ] Use MongoDB Atlas with IP whitelist
- [ ] Never commit `.env` file
- [ ] Use environment-specific configs

---

## 📞 Need Help?

**Common Commands:**

```bash
# Restart backend
npm run dev

# Reset database
npm run seed

# Check MongoDB status
mongosh --eval "db.adminCommand('ping')"

# View logs
tail -f logs/app.log  # if logging is configured
```

---

**🎉 You're all set! Happy coding!**
