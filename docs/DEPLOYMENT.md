# LifeDrop Deployment Guide

## Architecture
LifeDrop is decoupled into independent frontend and backend deployments:
- **Frontend Root**: `frontend/` (Deploys to Vercel or Netlify)
- **Backend Root**: `backend/` (Deploys to Render, Railway, or Heroku)
- **Database**: MongoDB Atlas

---

## Frontend Deployment (Vercel / Netlify)
1. Set Root Directory: `frontend/`
2. Build Command: `npm run build`
3. Output Directory: `dist`
4. Environment Variables:
   ```env
   VITE_API_BASE_URL=https://lifedrop-api.onrender.com/api
   ```

---

## Backend Deployment (Render / Railway)
1. Set Root Directory: `backend/`
2. Start Command: `npm start`
3. Environment Variables:
   ```env
   PORT=5000
   MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/lifedrop?retryWrites=true&w=majority
   NODE_ENV=production
   JWT_SECRET=production_super_secret_jwt_key_2026
   CLIENT_URL=https://lifedrop.vercel.app
   ```
