# ✅ Demo Recording Checklist

## 🎬 Before Recording

### Environment Setup
- [ ] MongoDB is running: `mongod --replSet rs0`
- [ ] MongoDB replica set initialized: `rs.initiate()` (if first time)
- [ ] Database is clean and seeded: `npm run seed`
- [ ] Server is **NOT** running yet (start during demo)
- [ ] Terminal window is clean and visible
- [ ] VS Code is open with these files:
  - [ ] `src/models/User.js`
  - [ ] `src/models/Transaction.js`
  - [ ] `src/controllers/transaction.controller.js`
  - [ ] `README.md`
  - [ ] `package.json`

### Postman Setup
- [ ] Postman collection imported
- [ ] Environment variables configured:
  - [ ] `base_url` = `http://localhost:5000`
  - [ ] `token` = (will be filled during demo)
- [ ] All requests tested once

### Screen Setup
- [ ] Screen resolution: 1920x1080 or 1280x720
- [ ] Close unnecessary applications
- [ ] Close browser tabs not needed
- [ ] Notifications disabled (Windows: Focus Assist ON)
- [ ] Desktop cleaned up (professional look)

### Recording Software
- [ ] OBS Studio / Camtasia opened
- [ ] Recording settings: 1080p @ 30fps, MP4 format
- [ ] Microphone tested and working
- [ ] Audio levels checked (not too loud/soft)
- [ ] Test recording done (5 seconds)

### Personal Prep
- [ ] Water nearby
- [ ] Good lighting
- [ ] Quiet environment
- [ ] Demo script reviewed 2-3 times
- [ ] Relaxed and confident 😊

---

## 📋 During Recording

### Introduction (2 min)
- [ ] Introduce the project and purpose
- [ ] Show `package.json` for tech stack
- [ ] Navigate through folder structure
- [ ] Highlight README.md features section

### Setup (1 min)
- [ ] Show `.env.example`
- [ ] Mention `npm install` already done
- [ ] Run `npm run seed` (wait for output)
- [ ] Explain the 3 test users created

### Server Start (30 sec)
- [ ] Run `npm start`
- [ ] Show server startup logs
- [ ] Point out MongoDB connection

### API Testing (6 min)
- [ ] Health check (30 sec)
- [ ] Login request (1 min)
  - [ ] Show request
  - [ ] Show response
  - [ ] Copy token
- [ ] Profile endpoint (1 min)
  - [ ] With valid token (success)
  - [ ] With invalid token (error)
- [ ] Transaction history (45 sec)
  - [ ] Show sent/received types
- [ ] Money transfer (2 min)
  - [ ] Successful transfer
  - [ ] Watch terminal logs
  - [ ] Verify balance updated
- [ ] Error cases (1.5 min)
  - [ ] Insufficient balance
  - [ ] Receiver not found
  - [ ] Transfer to self
  - [ ] Invalid amount

### Code Walkthrough (1 min)
- [ ] Show `transaction.controller.js`
- [ ] Highlight MongoDB session usage
- [ ] Point out transaction/rollback logic
- [ ] Explain ACID compliance

### Closing (30 sec)
- [ ] Summarize key features
- [ ] Mention assignment requirements met
- [ ] Thank viewers

---

## 🎯 After Recording

### Immediate
- [ ] Save recording
- [ ] Watch entire video once
- [ ] Note any major mistakes (decide if re-record needed)

### Editing (if needed)
- [ ] Trim dead air at start/end
- [ ] Remove major mistakes
- [ ] Add intro/outro text (optional)
- [ ] Add background music (optional, low volume)

### Export
- [ ] Format: MP4 (H.264)
- [ ] Resolution: 1920x1080 or 1280x720
- [ ] Frame rate: 30fps
- [ ] Bitrate: 5-8 Mbps (good quality)

### Quality Check
- [ ] Audio is clear and audible
- [ ] Screen is readable (text not too small)
- [ ] No long awkward pauses
- [ ] All features demonstrated
- [ ] Professional presentation

### Upload
- [ ] YouTube (Unlisted or Public)
- [ ] Google Drive (if submitting link)
- [ ] Local backup copy

---

## 🚨 Troubleshooting During Recording

### If MongoDB won't start:
- Check if already running: `mongosh`
- Kill existing process and restart
- Use MongoDB Atlas as fallback

### If seed fails:
- Stop server first
- Clear database manually
- Re-run seed

### If token expires mid-demo:
- Login again quickly
- Copy new token
- Continue from where you left off

### If you stumble on words:
- Pause naturally
- Take breath
- Continue (can edit later)

### If server crashes:
- Restart with `npm start`
- Explain it briefly (shows recovery skills)
- Continue demo

---

## 💡 Speaking Tips

### Pace
- Speak slower than normal conversation
- Pause 1 second after showing each response
- Give viewers time to read JSON

### Clarity
- Pronounce technical terms clearly
- Say "dollar" instead of just "$"
- Say "HTTP status 200" instead of just "200"

### Energy
- Maintain consistent enthusiasm
- Smile (it shows in your voice!)
- Imagine explaining to a friend

### Professionalism
- Avoid filler words ("um", "like", "you know")
- Don't apologize for small mistakes
- Stay confident throughout

---

## 🎯 Key Points to Emphasize

1. **"This is a production-style backend"** - not a hobby project
2. **"Atomic transactions using MongoDB sessions"** - fintech requirement
3. **"ACID compliance with automatic rollback"** - critical feature
4. **"JWT authentication with 1-hour expiry"** - security standard
5. **"Comprehensive error handling"** - edge cases covered
6. **"Clean MVC architecture"** - professional code structure
7. **"All assignment requirements met"** - ready for evaluation

---

## 📊 Time Targets

| Section | Target | Max |
|---------|--------|-----|
| Intro | 2 min | 2.5 min |
| Setup | 1 min | 1.5 min |
| Health/Login | 1.5 min | 2 min |
| Protected Routes | 1 min | 1.5 min |
| Transfers | 2.5 min | 3 min |
| Error Cases | 1.5 min | 2 min |
| Code Review | 1 min | 1.5 min |
| Closing | 30 sec | 1 min |
| **TOTAL** | **10 min** | **13 min** |

---

## ✨ Final Pre-Record Ritual

1. Deep breath
2. Smile
3. Check recording is ON
4. 3... 2... 1... Go!

**You've got this! 🚀**

---

Good luck with your recording! Remember: It doesn't have to be perfect, just professional and clear.
