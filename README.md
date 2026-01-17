# Lead Management CRM Dashboard

A full-stack Lead Management CRM Dashboard built with the MERN stack (MongoDB, Express, React, Node.js) featuring authentication, analytics, and comprehensive lead management capabilities.

![Lead CRM](https://img.shields.io/badge/Stack-MERN-green)
![License](https://img.shields.io/badge/License-MIT-blue)

## 🚀 Features

### Backend
- **RESTful API** with Express.js
- **MongoDB Atlas** integration with Mongoose ODM
- **JWT Authentication** for secure access
- **Advanced Querying**: Search, filter, sort, and pagination
- **Analytics API** with aggregated metrics
- **Data Seeding** with 750 realistic dummy leads

### Frontend
- **Modern React** with Hooks and Context API
- **Tailwind CSS** for responsive, mobile-first design
- **Recharts** for beautiful data visualizations
- **Protected Routes** with authentication
- **Real-time Search** and filtering
- **Interactive Dashboard** with key metrics

### Analytics Features
- Total Leads count
- Converted Leads (Won deals)
- Conversion Rate percentage
- Active Leads tracking
- Average Deal Value
- Won Deals Total Value
- Leads by Stage (Pie Chart)
- Leads by Source (Bar Chart)
- Recent leads (last 30 days)

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (free tier)

## 🛠️ Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd lead-management-crm
```

### 2. Backend Setup

```bash
# Install backend dependencies
npm install

# Create .env file
cp .env.example .env
```

Edit `.env` and add your MongoDB Atlas connection string:

```env
MONGODB_URI=mongodb+srv://your_username:your_password@cluster.mongodb.net/lead_crm?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PORT=5000
NODE_ENV=development
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install frontend dependencies
npm install

# Create .env file
cp .env.example .env
```

Edit `frontend/.env`:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Seed the Database

```bash
# From the root directory
npm run seed
```

This will:
- Clear existing data
- Create a default admin user (username: `admin`, password: `admin123`)
- Generate and insert 750 realistic leads

### 5. Run the Application

**Option 1: Run Backend and Frontend Separately**

```bash
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend
cd frontend
npm start
```

**Option 2: Run Both Concurrently**

```bash
# From root directory
npm run dev
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 📱 Default Login Credentials

```
Username: admin
Password: admin123
```

## 🌐 Deployment

### MongoDB Atlas Setup

1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster (M0 Sandbox)
3. Create a database user
4. Whitelist your IP (or use 0.0.0.0/0 for development)
5. Get connection string from "Connect" → "Connect your application"

### Backend Deployment (Render)

1. Create account at [Render.com](https://render.com)
2. Create new **Web Service**
3. Connect your GitHub repository
4. Configure:
   - **Build Command**: `npm install`
   - **Start Command**: `node backend/server.js`
   - **Environment Variables**: Add MONGODB_URI, JWT_SECRET, PORT
5. Deploy

### Backend Deployment (Railway)

1. Create account at [Railway.app](https://railway.app)
2. Create new project
3. Deploy from GitHub
4. Add environment variables
5. Deploy

### Frontend Deployment (Vercel)

1. Create account at [Vercel.com](https://vercel.com)
2. Import GitHub repository
3. Configure:
   - **Framework Preset**: Create React App
   - **Root Directory**: `frontend`
   - **Environment Variables**: Add REACT_APP_API_URL (your backend URL)
4. Deploy

### Frontend Deployment (Netlify)

1. Create account at [Netlify.com](https://netlify.com)
2. Create new site from Git
3. Configure:
   - **Base Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Publish Directory**: `frontend/build`
   - **Environment Variables**: Add REACT_APP_API_URL
4. Deploy

## 🗂️ Project Structure

```
lead-management-crm/
├── backend/
│   ├── models/
│   │   ├── Lead.js           # Lead schema
│   │   └── User.js           # User schema
│   ├── routes/
│   │   ├── auth.js           # Authentication routes
│   │   ├── leads.js          # Lead CRUD routes
│   │   └── analytics.js      # Analytics routes
│   ├── middleware/
│   │   └── auth.js           # JWT authentication middleware
│   ├── server.js             # Express server
│   └── seed.js               # Database seeding script
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.js     # Main layout with navigation
│   │   │   └── PrivateRoute.js # Protected route wrapper
│   │   ├── context/
│   │   │   └── AuthContext.js # Authentication context
│   │   ├── pages/
│   │   │   ├── Login.js      # Login page
│   │   │   ├── Dashboard.js  # Analytics dashboard
│   │   │   └── Leads.js      # Leads management page
│   │   ├── services/
│   │   │   └── api.js        # Axios API service
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── tailwind.config.js
│   └── package.json
├── .env.example
├── package.json
└── README.md
```

## 🎯 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Leads
- `GET /api/leads` - Get all leads (with search, filter, sort, pagination)
- `GET /api/leads/:id` - Get single lead
- `POST /api/leads` - Create new lead
- `PUT /api/leads/:id` - Update lead
- `DELETE /api/leads/:id` - Delete lead

### Analytics
- `GET /api/analytics` - Get dashboard analytics

### Health Check
- `GET /api/health` - API health status

## 🔍 API Query Parameters

### GET /api/leads

```
?page=1              # Page number (default: 1)
&limit=20            # Items per page (default: 20)
&search=John         # Search in name, email, company
&stage=Qualified     # Filter by stage
&source=LinkedIn     # Filter by source
&status=Active       # Filter by status
&sortBy=createdAt    # Sort field (createdAt, name, value, lastContactDate)
&sortOrder=desc      # Sort order (asc, desc)
```

## 🎨 Lead Stages

- New
- Contacted
- Qualified
- Proposal
- Negotiation
- Won
- Lost

## 📊 Lead Sources

- Website
- Referral
- LinkedIn
- Cold Call
- Email Campaign
- Trade Show
- Partner

## 🔐 Security Features

- JWT token-based authentication
- Password hashing with bcrypt
- Protected API routes
- Input validation
- CORS configuration

## 🛠️ Technologies Used

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Faker** - Dummy data generation

### Frontend
- **React** - UI library
- **React Router** - Routing
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **Lucide React** - Icons

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues and questions, please open an issue on GitHub.

## 🌟 Acknowledgments

- Built with ❤️ using the MERN stack
- UI inspired by modern CRM dashboards
- Icons by Lucide React

---

**Happy Lead Management! 🚀**
