# 🧠 NeuroLearn — Adaptive Learning Platform

AI-powered learning for neurodivergent students. Uses **free Gemini API** — no credit card needed!

---

## 🆓 Get Your FREE API Key (2 minutes)

1. Go to → **https://aistudio.google.com/app/apikey**
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy it → paste into `backend/.env`

---

## 🚀 Setup & Run

### 1. Install dependencies
```bash
npm run install:all
```

### 2. Fill in `backend/.env`
```env
GEMINI_API_KEY=AIzaSy...your_key_here
MONGODB_URI=mongodb://localhost:27017/neurolearn
JWT_SECRET=any_long_random_string_here
```

### 3. Start the app
```bash
npm run dev
```

- **Frontend** → http://localhost:3000
- **Backend**  → http://localhost:5000

### Demo login (no signup needed)
```
Email:    demo@neurolearn.ai
Password: demo123
```

---

## 📁 Project Structure

```
neurolearn/
├── backend/
│   ├── models/
│   │   ├── User.js          # Auth user schema
│   │   ├── Vocabulary.js    # Saved word definitions
│   │   └── History.js       # Session history + quiz scores
│   ├── routes/
│   │   ├── auth.js          # Register / Login / JWT
│   │   ├── ai.js            # Gemini: process, define, quiz
│   │   ├── vocabulary.js    # CRUD vocabulary (MongoDB)
│   │   ├── history.js       # CRUD history (MongoDB)
│   │   └── export.js        # PDF export via pdfkit
│   ├── server.js
│   ├── package.json
│   └── .env                 ← PUT YOUR KEYS HERE
│
└── frontend/
    ├── public/index.html
    ├── src/
    │   ├── App.jsx          # Full UI — Auth + Dashboard
    │   ├── index.js
    │   ├── contexts/AppContext.jsx
    │   ├── utils/api.js
    │   └── styles/globals.css
    └── package.json
```

---

## ✨ Features

| Feature | Details |
|---------|---------|
| 🤖 AI Text Processing | Gemini simplifies, chunks, extracts keywords |
| 👁 Dyslexia Mode | OpenDyslexic font, amber tones, wide letter spacing |
| ⚡ ADHD Focus Mode | One chunk at a time, 45s nudge timer, no distractions |
| 📖 Word Definitions | Click any word → AI definition saved to MongoDB |
| 🧩 Smart Quiz | 5 MCQs auto-generated with explanations |
| 🗄️ MongoDB Storage | Vocabulary + history persist across sessions |
| 📄 PDF Export | Download summary + vocabulary as PDF |
| 🔐 Auth System | Register / Login / JWT tokens |

---

## 🆓 Free Services Used

| Service | Free Tier |
|---------|-----------|
| **Gemini API** | 15 req/min, 1M tokens/day — free forever |
| **MongoDB Atlas** | 512MB free — https://mongodb.com/atlas |

---

## 🔌 API Endpoints

```
POST /api/auth/register     Create account
POST /api/auth/login        Login → JWT token
GET  /api/auth/me           Verify token

POST /api/ai/process        Process + simplify text
POST /api/ai/define         Define a word
POST /api/ai/quiz           Generate quiz

GET  /api/vocabulary/:sid   Get saved words
POST /api/vocabulary        Save a word
DEL  /api/vocabulary/:sid/:word

GET  /api/history/:sid      Get history
POST /api/history           Save session
DEL  /api/history/:sid/:id

POST /api/export/pdf        Download PDF summary
GET  /api/health            Server status
```
