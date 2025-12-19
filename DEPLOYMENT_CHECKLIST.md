# ✈️ Deployment Checklist - P2P Wallet Backend

Use this checklist to deploy your backend to production safely.

---

## 📋 Pre-Deployment Checklist

### 🔐 Security
- [ ] Change `JWT_SECRET` to a cryptographically secure random string
  ```bash
  node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
  ```
- [ ] Set `NODE_ENV=production` in environment variables
- [ ] Review all environment variables (no hardcoded secrets)
- [ ] Enable HTTPS on deployment platform
- [ ] Verify `.env` is in `.gitignore`
- [ ] Remove or disable development logging

### 🗄️ Database
- [ ] Set up MongoDB Atlas cluster (or production MongoDB)
- [ ] Create database user with strong password
- [ ] Whitelist production server IP addresses
- [ ] Enable MongoDB backup/snapshots
- [ ] Update `MONGODB_URI` with production connection string
- [ ] Test connection from production environment
- [ ] Run seed script: `npm run seed` (for initial data)

### 🔧 Code
- [ ] All dependencies in `package.json` production-ready
- [ ] Remove unused dependencies
- [ ] Test all API endpoints work
- [ ] Verify error handling covers edge cases
- [ ] Check CORS settings match frontend URL
- [ ] Confirm `package.json` scripts are correct

### 🧪 Testing
- [ ] Test login with all seed accounts
- [ ] Test money transfer (verify atomic transactions)
- [ ] Test insufficient balance scenario
- [ ] Test invalid credentials
- [ ] Test protected routes without token (should fail)
- [ ] Import & run Postman collection
- [ ] Load test with multiple concurrent requests

### 📊 Monitoring
- [ ] Set up logging service (optional: Logtail, Papertrail)
- [ ] Configure error tracking (optional: Sentry)
- [ ] Set up uptime monitoring (optional: UptimeRobot)
- [ ] Create health check alerts

---

## 🚀 Deployment Steps

### Option 1: Railway (Recommended)

1. **Create Railway Account**
   - Visit [railway.app](https://railway.app)
   - Sign up with GitHub

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your backend repository

3. **Add MongoDB**
   - Click "+ New"
   - Select "Database" → "MongoDB"
   - Railway auto-provisions MongoDB

4. **Set Environment Variables**
   ```env
   NODE_ENV=production
   JWT_SECRET=<your_generated_secret>
   JWT_EXPIRE=7d
   FRONTEND_URL=<your_deployed_frontend_url>
   ```
   Note: `MONGODB_URI` auto-set by Railway if using their MongoDB

5. **Deploy**
   - Railway auto-detects Node.js
   - Runs `npm install` and `npm start`
   - Deployment URL provided (e.g., `p2p-wallet-api.railway.app`)

6. **Seed Database**
   - Use Railway CLI or web shell:
   ```bash
   npm run seed
   ```

7. **Test**
   ```bash
   curl https://your-app.railway.app/api/health
   ```

---

### Option 2: Render

1. **Create Render Account**
   - Visit [render.com](https://render.com)
   - Sign up with GitHub

2. **Create Web Service**
   - Click "New" → "Web Service"
   - Connect GitHub repository
   - Select backend directory

3. **Configure**
   - **Name:** p2p-wallet-api
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** Free

4. **Add MongoDB Atlas**
   - Create MongoDB Atlas cluster
   - Get connection string
   - Add to Render environment variables

5. **Set Environment Variables**
   ```env
   NODE_ENV=production
   MONGODB_URI=mongodb+srv://...
   JWT_SECRET=<your_generated_secret>
   JWT_EXPIRE=7d
   FRONTEND_URL=<your_frontend_url>
   ```

6. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment (~5 min)

7. **Seed Database**
   - Use Render Shell:
   ```bash
   npm run seed
   ```

---

### Option 3: Heroku

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   ```

2. **Login**
   ```bash
   heroku login
   ```

3. **Create App**
   ```bash
   cd backend
   heroku create p2p-wallet-api
   ```

4. **Add MongoDB**
   ```bash
   # Option A: MongoDB Atlas (manual)
   # Add MONGODB_URI to config vars

   # Option B: Heroku MongoDB add-on (paid)
   heroku addons:create mongolab
   ```

5. **Set Config Vars**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set JWT_SECRET=<your_secret>
   heroku config:set JWT_EXPIRE=7d
   heroku config:set FRONTEND_URL=<your_frontend>
   heroku config:set MONGODB_URI=<atlas_uri>
   ```

6. **Deploy**
   ```bash
   git push heroku main
   ```

7. **Seed Database**
   ```bash
   heroku run npm run seed
   ```

8. **Check Logs**
   ```bash
   heroku logs --tail
   ```

---

## 📝 Post-Deployment Checklist

### ✅ Verification
- [ ] Health endpoint responds: `GET /api/health`
- [ ] Login endpoint works: `POST /api/auth/login`
- [ ] Protected endpoints require token
- [ ] CORS allows frontend requests
- [ ] Database seeded successfully
- [ ] Transaction atomicity works (test transfer)
- [ ] Error responses formatted correctly

### 🔗 Frontend Integration
- [ ] Update frontend API URL to production backend
- [ ] Test login from deployed frontend
- [ ] Test money transfer from frontend
- [ ] Test logout
- [ ] Test protected route navigation

### 📊 Monitoring Setup
- [ ] Set up uptime monitoring
- [ ] Configure error alerts
- [ ] Test health check endpoint
- [ ] Monitor database connections
- [ ] Check response times

### 📚 Documentation
- [ ] Update README with production URL
- [ ] Document environment variables
- [ ] Share Postman collection with team
- [ ] Document deployment process
- [ ] Add runbook for common issues

---

## 🔄 CI/CD (Optional)

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Railway

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Install Railway
        run: npm i -g @railway/cli
      
      - name: Deploy
        run: railway up
        env:
          RAILWAY_TOKEN: ${{ secrets.RAILWAY_TOKEN }}
```

---

## 🐛 Troubleshooting

### Issue: MongoDB connection fails

**Check:**
- [ ] Connection string correct
- [ ] IP address whitelisted (MongoDB Atlas)
- [ ] Network access configured
- [ ] Username/password correct
- [ ] Database name in connection string

**Solution:**
```bash
# Test connection locally first
mongosh "your_connection_string"
```

---

### Issue: JWT verification fails

**Check:**
- [ ] Same `JWT_SECRET` in .env
- [ ] Token format: `Bearer <token>`
- [ ] Token not expired
- [ ] Clock sync (production server time)

**Solution:**
```bash
# Generate new token by logging in again
```

---

### Issue: CORS errors

**Check:**
- [ ] `FRONTEND_URL` matches exactly (no trailing slash)
- [ ] CORS middleware configured
- [ ] Preflight requests handled

**Solution:**
```javascript
// In app.js
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}));
```

---

### Issue: Slow responses

**Check:**
- [ ] Database indexes created
- [ ] MongoDB connection pooling
- [ ] Network latency (region)

**Solution:**
- Deploy backend near frontend
- Use MongoDB Atlas in same region
- Enable database indexes

---

## 📈 Performance Optimization

### After Deployment

- [ ] Enable database indexes:
  ```javascript
  // Automatically created by Mongoose schemas
  // Verify in MongoDB Atlas UI
  ```

- [ ] Add Redis caching (optional):
  ```bash
  npm install redis
  ```

- [ ] Enable compression:
  ```bash
  npm install compression
  ```

- [ ] Add rate limiting:
  ```bash
  npm install express-rate-limit
  ```

---

## 🎯 Success Criteria

Your deployment is successful when:

- ✅ Health endpoint returns `200 OK`
- ✅ Login works from deployed frontend
- ✅ Money transfers complete successfully
- ✅ Transaction history displays correctly
- ✅ No CORS errors in browser console
- ✅ Response times < 500ms
- ✅ Zero server errors in logs

---

## 📞 Support Resources

**Platform Documentation:**
- Railway: [docs.railway.app](https://docs.railway.app)
- Render: [render.com/docs](https://render.com/docs)
- Heroku: [devcenter.heroku.com](https://devcenter.heroku.com)
- MongoDB Atlas: [docs.atlas.mongodb.com](https://docs.atlas.mongodb.com)

**Community:**
- Railway Discord
- Render Community
- Stack Overflow (tag: express, mongodb, jwt)

---

## 🎉 Deployment Complete!

Once all checkboxes are marked:

1. **Test thoroughly** with real data
2. **Monitor** for 24 hours
3. **Document** any issues encountered
4. **Share** production URLs with team

---

**🚀 Your P2P Wallet backend is now live!**

---

*Last updated: December 18, 2025*  
*Version: 1.0.0*
