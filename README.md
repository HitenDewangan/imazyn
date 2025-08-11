# 🎬 Imazyn - Collaborative Filmmaking Platform

A full-stack MERN application connecting amateur filmmakers with creative professionals. Built as a production-ready L2 project for real-world usage.

## 🚀 Features

### Core Platform Features
- **Two-sided Marketplace**: Filmmakers post projects, creatives apply for roles
- **Professional Profiles**: Showcase portfolios, equipment, and experience
- **Project Management**: Complete lifecycle from posting to completion
- **Real-time Chat**: Socket.io-powered messaging system
- **Review & Rating System**: Build trust through peer reviews
- **Advanced Search**: Filter by role, location, equipment, and experience
- **Equipment Marketplace**: List and discover filming equipment

### Technical Features
- **Scalable Architecture**: Microservices-ready structure
- **Real-time Updates**: Live notifications and messaging
- **File Upload System**: Portfolio media management
- **Security**: JWT authentication, rate limiting, input validation
- **Performance**: Optimized queries, caching, and CDN integration
- **Monitoring**: Comprehensive logging and error tracking

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js with TypeScript
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT tokens + bcrypt
- **Real-time**: Socket.io
- **File Storage**: Cloudinary/AWS S3
- **Logging**: Winston
- **Security**: Helmet, CORS, Rate Limiting

### Frontend
- **Framework**: React 18+ with TypeScript
- **Build Tool**: Vite
- **Routing**: React Router DOM v6
- **State Management**: Context API + React Query
- **Styling**: Tailwind CSS
- **UI Components**: Headless UI
- **Forms**: React Hook Form + Yup
- **Real-time**: Socket.io Client

### DevOps & Deployment
- **Development**: Concurrent dev servers
- **Production**: Vercel (Frontend) + Railway/Render (Backend)
- **Database**: MongoDB Atlas (Cloud)
- **CDN**: Cloudinary for media files

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (v8 or higher) - comes with Node.js
- **MongoDB** - [Install locally](https://docs.mongodb.com/manual/installation/) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- **Git** - [Download](https://git-scm.com/)

## 🚦 Quick Start

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd imazyn-platform
```

### 2. Install Dependencies
```bash
# Install root dependencies
npm install

# Install all project dependencies (frontend + backend)
npm run install:all
```

### 3. Environment Setup

#### Backend Environment
```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` with your configuration:
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/imazyn_dev

# JWT Secrets (generate secure keys for production)
JWT_SECRET=your_super_secret_jwt_key_here
JWT_REFRESH_SECRET=your_refresh_token_secret_here

# Email Configuration (for notifications)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

# Cloudinary (for file uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

#### Frontend Environment
```bash
cd frontend
echo "VITE_API_URL=http://localhost:5000/api" > .env
```

### 4. Start Development Servers
```bash
# From project root - starts both frontend and backend
npm run dev
```

Or start them individually:
```bash
# Backend only
npm run dev:backend

# Frontend only  
npm run dev:frontend
```

### 5. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/health

## 📁 Project Structure

```
imazyn-platform/
├── backend/                    # Node.js/Express API
│   ├── src/
│   │   ├── config/            # Database, app configuration
│   │   ├── controllers/       # Route controllers
│   │   ├── middleware/        # Custom middleware
│   │   ├── models/           # Mongoose models
│   │   ├── routes/           # API routes
│   │   ├── services/         # Business logic
│   │   ├── types/            # TypeScript type definitions
│   │   ├── utils/            # Helper functions
│   │   └── server.ts         # App entry point
│   ├── dist/                 # Compiled JavaScript (generated)
│   ├── logs/                 # Application logs (generated)
│   └── package.json
├── frontend/                  # React application
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/           # Route components
│   │   ├── hooks/           # Custom React hooks
│   │   ├── services/        # API services
│   │   ├── context/         # React Context providers
│   │   ├── utils/           # Helper functions
│   │   ├── types/           # TypeScript type definitions
│   │   └── main.tsx         # App entry point
│   ├── public/              # Static assets
│   └── package.json
├── docs/                     # Documentation files
├── TECHNICAL_ARCHITECTURE.md # Detailed architecture docs
└── README.md                # This file
```

## 🧪 Available Scripts

### Root Level
```bash
npm run dev              # Start both frontend and backend
npm run build            # Build both projects for production
npm run start            # Start production servers
npm run install:all      # Install all dependencies
npm run clean            # Remove all node_modules
npm run lint             # Lint both projects
```

### Backend (`cd backend`)
```bash
npm run dev              # Start development server with hot reload
npm run build            # Compile TypeScript to JavaScript
npm run start            # Start production server
npm run lint             # Run ESLint
npm run test             # Run tests
npm run seed             # Seed database with sample data
```

### Frontend (`cd frontend`)
```bash
npm run dev              # Start development server
npm run build            # Build for production
npm run preview          # Preview production build
npm run lint             # Run ESLint
npm run type-check       # Run TypeScript type checking
```

## 🔧 Configuration

### Database Setup
1. **Local MongoDB**: Install and start MongoDB locally
2. **MongoDB Atlas**: Create a cloud database and update `MONGODB_URI`

### Email Configuration
For user notifications and password resets:
1. Gmail: Enable 2FA and generate an app password
2. Update `EMAIL_*` variables in backend `.env`

### File Upload Configuration
For portfolio and media uploads:
1. **Cloudinary**: Sign up for free account
2. Get your cloud name, API key, and secret
3. Update `CLOUDINARY_*` variables in backend `.env`

## 🚀 Deployment

### Development Deployment
- **Frontend**: Vercel (automatic deployment from Git)
- **Backend**: Railway, Render, or Heroku
- **Database**: MongoDB Atlas

### Production Deployment
1. **Environment Variables**: Set all production environment variables
2. **Build**: Run `npm run build` to create production builds
3. **Deploy**: Use your preferred hosting platform
4. **Domain**: Configure custom domain and SSL

## 🔐 Security Features

- JWT-based authentication with refresh tokens
- Password hashing with bcrypt
- Rate limiting on all endpoints
- Input validation and sanitization
- CORS configuration
- Security headers with Helmet
- File upload validation
- SQL injection prevention (NoSQL)

## 📊 Monitoring & Logging

- **Winston Logger**: Structured logging with different levels
- **Error Tracking**: Comprehensive error handling and logging
- **API Monitoring**: Request/response logging
- **Database Logging**: Query performance monitoring

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 API Documentation

See `/docs/API.md` for detailed API documentation (coming soon).

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Issues**
   - Ensure MongoDB is running locally or check Atlas connection
   - Verify `MONGODB_URI` in environment variables

2. **Port Already in Use**
   - Change `PORT` in backend `.env`
   - Kill existing processes: `npx kill-port 5000`

3. **Build Errors**
   - Clear node_modules: `npm run clean && npm run install:all`
   - Check TypeScript errors: `npm run type-check`

4. **Environment Variables Not Loading**
   - Ensure `.env` files are in correct locations
   - Restart development servers after changes

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Your Name** - Full Stack Developer
- **Project Type**: L2 Final Term Project
- **Purpose**: Production-ready collaborative filmmaking platform

## 🙏 Acknowledgments

- Built for real-world usage by amateur filmmakers and creative professionals
- Designed with scalability and security in mind
- Ready for deployment and actual user adoption

---

**🎬 Ready to connect filmmakers with creative talent? Let's build amazing films together!**
