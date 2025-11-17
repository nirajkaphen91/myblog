# Quick Deployment Guide

## Option 1: Railway (Easiest)
1. Push code to GitHub
2. Go to railway.app
3. Connect GitHub repo
4. Deploy both frontend and backend
5. Add MySQL database service

## Option 2: Vercel + Railway
1. Frontend: Deploy to Vercel (vercel.com)
2. Backend: Deploy to Railway (railway.app)
3. Update API URLs in frontend

## Option 3: Local Demo
1. Install XAMPP for MySQL
2. Run backend: `npm run dev`
3. Run frontend: `npm start`
4. Access at localhost:3000

## Environment Setup for Deployment
Update these in your hosting platform:

Backend (.env):
```
PORT=5000
DB_HOST=your_db_host
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=blog_db
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
```

Frontend (update API_URL in src/services/api.js):
```javascript
const API_URL = 'https://your-backend-url.com/api';
```