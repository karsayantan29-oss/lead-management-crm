# 🎯 QUICK START GUIDE

## Get Started in 5 Minutes!

### Step 1: Extract & Install (2 minutes)
```bash
# Extract the zip file
unzip lead-management-crm.zip
cd lead-management-crm

# Install backend dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### Step 2: Setup MongoDB Atlas (3 minutes)
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up (free)
3. Create FREE cluster (M0)
4. Create database user (username/password)
5. Add IP: 0.0.0.0/0 (for testing)
6. Get connection string

### Step 3: Configure Environment
```bash
# Create backend .env
cp .env.example .env

# Edit .env and add:
MONGODB_URI=your_mongodb_connection_string_here
JWT_SECRET=my_super_secret_key_12345
PORT=5000
NODE_ENV=development

# Create frontend .env
cd frontend
cp .env.example .env

# Edit frontend/.env and add:
REACT_APP_API_URL=http://localhost:5000/api
```

### Step 4: Seed Database
```bash
# From root directory
npm run seed
```

You should see:
```
✅ MongoDB connected
✅ Existing data cleared
✅ Default user created (username: admin, password: admin123)
✅ 750 leads inserted successfully
```

### Step 5: Run the App!
```bash
# Option 1: Run backend and frontend separately
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend
cd frontend
npm start

# Option 2: Run both together
npm run dev
```

### Step 6: Login & Explore 🎉
1. Open browser: http://localhost:3000
2. Login with:
   - Username: `admin`
   - Password: `admin123`
3. Explore:
   - Dashboard with analytics
   - Leads page with 750 dummy leads
   - Search, filter, sort features
   - Click any lead to view details

---

## 📂 Project Structure
```
lead-management-crm/
├── backend/              # Express.js backend
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   ├── middleware/      # Auth middleware
│   ├── server.js        # Main server file
│   └── seed.js          # Database seeding
├── frontend/            # React frontend
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── context/     # Auth context
│   │   ├── pages/       # Main pages
│   │   └── services/    # API service
│   └── public/
├── README.md            # Full documentation
├── DEPLOYMENT.md        # Deployment guide
└── package.json         # Root dependencies
```

---

## ✨ Key Features

### Backend APIs
✅ `POST /api/auth/login` - Authentication
✅ `GET /api/leads` - Get leads (search, filter, sort, paginate)
✅ `GET /api/leads/:id` - Get single lead
✅ `GET /api/analytics` - Dashboard metrics

### Frontend Features
✅ JWT Authentication
✅ Protected routes
✅ Analytics dashboard with charts
✅ Lead management table
✅ Real-time search
✅ Advanced filters (stage, source, status)
✅ Sorting options
✅ Pagination
✅ Lead details modal
✅ Mobile responsive design

### Analytics Metrics
📊 Total Leads
📊 Converted Leads
📊 Conversion Rate
📊 Active Leads
📊 Average Deal Value
📊 Won Deals Value
📊 Leads by Stage (Pie Chart)
📊 Leads by Source (Bar Chart)

---

## 🚀 Deploy to Production

See **DEPLOYMENT.md** for complete guide to deploy:
- Backend: Render.com or Railway.app (FREE)
- Frontend: Vercel.com or Netlify.com (FREE)
- Database: MongoDB Atlas M0 (FREE)

**Total deployment time: ~15 minutes**

---

## 🛠️ Tech Stack

**Backend:**
- Node.js + Express.js
- MongoDB + Mongoose
- JWT Authentication
- Bcrypt for passwords

**Frontend:**
- React 18
- React Router v6
- Tailwind CSS
- Recharts
- Axios
- Lucide Icons

---

## 🐛 Common Issues

**MongoDB connection error?**
- Check your connection string
- Whitelist IP: 0.0.0.0/0
- Verify database user credentials

**Port already in use?**
- Change PORT in .env
- Or kill process: `lsof -ti:5000 | xargs kill`

**CORS errors?**
- Backend CORS is already configured
- Check REACT_APP_API_URL ends with /api

**No leads showing?**
- Run: `npm run seed`
- Check backend is running
- Check browser console for errors

---

## 📞 Need Help?

1. Check **README.md** for full documentation
2. Check **DEPLOYMENT.md** for deployment guide
3. Review browser console for errors
4. Check backend terminal for server logs

---

## 🎓 Learn & Customize

**Modify Lead Fields:**
- Edit `backend/models/Lead.js`
- Update seed data in `backend/seed.js`
- Update frontend forms

**Add New Features:**
- Create new routes in `backend/routes/`
- Add new pages in `frontend/src/pages/`
- Update navigation in `Layout.js`

**Customize UI:**
- Edit Tailwind config: `frontend/tailwind.config.js`
- Modify colors, fonts, spacing
- Update component styles

---

## 🌟 What's Next?

After getting it running:
1. ✅ Test all features locally
2. ✅ Deploy to production (see DEPLOYMENT.md)
3. ✅ Customize for your needs
4. ✅ Add more features
5. ✅ Share with your team!

---

**Enjoy your new CRM! 🎉**

Built with ❤️ using the MERN stack
