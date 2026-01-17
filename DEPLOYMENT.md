# 🚀 Deployment Guide - Lead Management CRM

## Quick Start Guide

### Step 1: MongoDB Atlas Setup (5 minutes)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for a free account
3. Click "Build a Database" → Choose **FREE M0** tier
4. Select a cloud provider and region (closest to you)
5. Create cluster (takes 3-5 minutes)
6. Click "Database Access" → Add New Database User:
   - Username: `leadcrm`
   - Password: Generate secure password (save it!)
7. Click "Network Access" → Add IP Address:
   - For testing: `0.0.0.0/0` (allow from anywhere)
   - For production: Add your server IP
8. Click "Connect" → "Connect your application":
   - Copy connection string
   - Replace `<password>` with your password
   - Replace `myFirstDatabase` with `lead_crm`

Example: `mongodb+srv://leadcrm:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/lead_crm?retryWrites=true&w=majority`

---

## 🖥️ Backend Deployment

### Option A: Deploy to Render (Recommended - Free Tier)

1. **Create Render Account**
   - Go to [Render.com](https://render.com)
   - Sign up with GitHub

2. **Deploy Backend**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     ```
     Name: lead-crm-backend
     Environment: Node
     Build Command: npm install
     Start Command: node backend/server.js
     ```

3. **Add Environment Variables**
   ```
   MONGODB_URI = your_mongodb_connection_string
   JWT_SECRET = your_random_secret_key_123456789
   PORT = 5000
   NODE_ENV = production
   ```

4. **Deploy**
   - Click "Create Web Service"
   - Wait 3-5 minutes for deployment
   - Copy your backend URL (e.g., `https://lead-crm-backend.onrender.com`)

5. **Seed Database**
   - In Render dashboard, go to "Shell"
   - Run: `npm run seed`

### Option B: Deploy to Railway

1. Go to [Railway.app](https://railway.app)
2. Sign in with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Add environment variables (same as above)
6. Railway auto-detects Node.js and deploys
7. Copy your backend URL from Railway dashboard

---

## 🌐 Frontend Deployment

### Option A: Deploy to Vercel (Recommended)

1. **Create Vercel Account**
   - Go to [Vercel.com](https://vercel.com)
   - Sign up with GitHub

2. **Deploy Frontend**
   - Click "New Project"
   - Import your GitHub repository
   - Configure:
     ```
     Framework Preset: Create React App
     Root Directory: frontend
     Build Command: npm run build
     Output Directory: build
     ```

3. **Add Environment Variable**
   ```
   REACT_APP_API_URL = https://your-backend-url.onrender.com/api
   ```
   ⚠️ **Important**: Use your Render backend URL here!

4. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Your app is live! 🎉

### Option B: Deploy to Netlify

1. Go to [Netlify.com](https://netlify.com)
2. Click "Add new site" → "Import from Git"
3. Select your repository
4. Configure:
   ```
   Base directory: frontend
   Build command: npm run build
   Publish directory: frontend/build
   ```
5. Add environment variable:
   ```
   REACT_APP_API_URL = https://your-backend-url.onrender.com/api
   ```
6. Deploy

---

## 🧪 Testing Your Deployment

1. **Backend Health Check**
   ```
   Visit: https://your-backend-url.onrender.com/api/health
   Should return: {"status":"ok","message":"Lead Management CRM API is running"}
   ```

2. **Frontend Access**
   ```
   Visit: https://your-app.vercel.app
   Login with:
     Username: admin
     Password: admin123
   ```

3. **Test Features**
   - ✅ Login works
   - ✅ Dashboard shows analytics
   - ✅ Leads page loads with data
   - ✅ Search and filters work
   - ✅ Click on a lead to view details

---

## 🔧 Local Development

### Backend
```bash
cd lead-management-crm
npm install
cp .env.example .env
# Edit .env with your MongoDB URI
npm run seed
npm run server
```

Backend runs at: `http://localhost:5000`

### Frontend
```bash
cd frontend
npm install
cp .env.example .env
# Edit .env with REACT_APP_API_URL=http://localhost:5000/api
npm start
```

Frontend runs at: `http://localhost:3000`

---

## 🐛 Troubleshooting

### Issue: "MongoDB connection error"
**Solution**: 
- Check your MongoDB URI is correct
- Verify IP address is whitelisted (0.0.0.0/0 for testing)
- Ensure database user has correct permissions

### Issue: "CORS error in browser"
**Solution**:
- Backend CORS is configured for all origins
- Ensure REACT_APP_API_URL includes `/api` at the end
- Check backend is running and accessible

### Issue: "No leads showing"
**Solution**:
- Run seed script: `npm run seed` in backend
- Check backend logs for errors
- Verify MongoDB connection is successful

### Issue: "Token expired" or authentication errors
**Solution**:
- Logout and login again
- Clear browser localStorage
- Verify JWT_SECRET is set in backend

### Issue: Render backend sleeps after inactivity
**Solution**:
- Free tier sleeps after 15 min of inactivity
- First request takes 30-50 seconds to wake up
- Consider upgrading to paid tier for production

---

## 📊 Environment Variables Checklist

### Backend (.env)
```
✅ MONGODB_URI (from MongoDB Atlas)
✅ JWT_SECRET (random string, keep secret)
✅ PORT (5000 for local, auto for hosting)
✅ NODE_ENV (development/production)
```

### Frontend (.env)
```
✅ REACT_APP_API_URL (backend API URL with /api)
```

---

## 🎯 Post-Deployment Steps

1. **Update README** with your live URLs
2. **Test all features** thoroughly
3. **Change default password** in production
4. **Enable MongoDB backups** in Atlas
5. **Monitor performance** in hosting dashboards
6. **Set up custom domain** (optional)

---

## 💰 Free Tier Limits

### Render (Backend)
- ✅ 750 hours/month free
- ✅ Auto-sleep after 15 min inactivity
- ✅ 512 MB RAM

### Vercel (Frontend)
- ✅ Unlimited bandwidth
- ✅ 100 GB bandwidth/month
- ✅ Auto-scaling

### MongoDB Atlas
- ✅ 512 MB storage
- ✅ Shared RAM
- ✅ Perfect for development

---

## 🚀 Going to Production

For production use:
1. **Change default admin password**
2. **Use strong JWT_SECRET**
3. **Restrict MongoDB IP whitelist**
4. **Enable MongoDB backups**
5. **Add monitoring/logging**
6. **Set up CI/CD pipeline**
7. **Consider paid tiers** for better performance

---

## 📞 Need Help?

- Check logs in Render/Vercel dashboard
- Review browser console for frontend errors
- Check Network tab for API call issues
- Verify environment variables are set correctly

---

**Deployment Time: ~15-20 minutes total** ⏱️

Good luck with your deployment! 🎉
