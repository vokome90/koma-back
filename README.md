# koma-back

Clean, minimal TypeScript backend starter — built for speed in Termux and beyond.

## ✨ Features
- Express + TypeScript
- Hot-reload dev (`npm run dev`)
- Structured folders: routes, middleware
- .env support, CORS, logging
- Prettier + ESLint ready

## 🚀 Quick Start
```bash
# 1. install deps
npm install

# 2. copy env
cp .env.example .env

# 3. dev
npm run dev
```
Visit http://localhost:3000/health

## 📁 Structure
```
src/
  index.ts      # entry
  app.ts        # express app
  routes/
    health.ts   # /health
  middleware/
    logger.ts
```

## 🛠 Build
```bash
npm run build
npm start
```

MIT © vokome90
