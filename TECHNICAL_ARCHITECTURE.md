# Imazyn - Technical Architecture

## 🏗️ System Architecture Overview

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend       │    │   Database      │
│   (React.js)    │◄──►│   (Node.js +    │◄──►│   (MongoDB)     │
│                 │    │    Express.js)  │    │                 │
│   - Components  │    │   - REST APIs   │    │   - Collections │
│   - State Mgmt  │    │   - Auth        │    │   - Indexes     │
│   - Routing     │    │   - Middleware  │    │   - Validation  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         │              ┌─────────────────┐              │
         │              │   File Storage  │              │
         └──────────────►│   (Cloud/Local) │◄─────────────┘
                        │   - Portfolios  │
                        │   - Images      │
                        │   - Videos      │
                        └─────────────────┘
```

## 🎯 Tech Stack Specifications

### **Frontend (React.js)**
- **Framework**: React 18+ with Vite for fast development
- **Routing**: React Router DOM v6
- **State Management**: 
  - Context API for global state (user auth, theme)
  - React Query/TanStack Query for server state
- **UI Library**: 
  - Tailwind CSS for styling
  - Headless UI or Shadcn/ui for components
- **Form Handling**: React Hook Form + Yup validation
- **File Upload**: react-dropzone for portfolio uploads
- **Real-time**: Socket.io-client for chat functionality

### **Backend (Node.js + Express.js)**
- **Runtime**: Node.js 18+
- **Framework**: Express.js with TypeScript
- **Authentication**: JWT tokens + bcrypt for password hashing
- **File Upload**: Multer middleware
- **Validation**: express-validator
- **Rate Limiting**: express-rate-limit
- **CORS**: cors middleware
- **Security**: helmet for security headers
- **Real-time**: Socket.io for chat system
- **Email**: Nodemailer for notifications

### **Database (MongoDB)**
- **Database**: MongoDB Atlas (cloud) or local MongoDB
- **ODM**: Mongoose for schema modeling
- **Indexing**: Compound indexes for search optimization
- **Aggregation**: MongoDB aggregation pipelines for complex queries

### **File Storage**
- **Development**: Local file system
- **Production**: Cloudinary or AWS S3 for media files

### **Deployment**
- **Development**: Local development servers
- **Staging**: Vercel (frontend) + Railway/Render (backend)
- **Production**: Custom domain with cloud hosting

## 🗄️ Database Schema Design

### **Users Collection**
```javascript
{
  _id: ObjectId,
  email: String (unique),
  password: String (hashed),
  profile: {
    firstName: String,
    lastName: String,
    avatar: String,
    bio: String,
    location: String,
    phone: String
  },
  roles: [String], // ['filmmaker', 'editor', 'actor', 'musician']
  userType: String, // 'creator' or 'poster' or 'both'
  portfolio: {
    works: [{
      title: String,
      description: String,
      mediaType: String, // 'video', 'image', 'audio'
      url: String,
      thumbnailUrl: String
    }],
    equipment: [{
      category: String, // 'camera', 'lens', 'audio', 'lighting'
      name: String,
      model: String,
      description: String
    }],
    experience: [{
      projectName: String,
      role: String,
      duration: String,
      description: String
    }]
  },
  ratings: {
    average: Number,
    count: Number
  },
  availability: {
    status: String, // 'available', 'busy', 'not-available'
    preferredLocations: [String]
  },
  socialLinks: {
    website: String,
    youtube: String,
    instagram: String,
    linkedin: String
  },
  createdAt: Date,
  updatedAt: Date,
  isActive: Boolean,
  emailVerified: Boolean
}
```

### **Projects Collection**
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  genre: String,
  poster: ObjectId (ref: Users),
  requirements: {
    roles: [{
      role: String,
      count: Number,
      skills: [String],
      experience: String,
      equipment: [String]
    }]
  },
  budget: {
    min: Number,
    max: Number,
    currency: String
  },
  location: {
    type: String, // 'on-site', 'remote', 'hybrid'
    city: String,
    state: String,
    country: String
  },
  timeline: {
    startDate: Date,
    endDate: Date,
    applicationDeadline: Date
  },
  status: String, // 'open', 'in-progress', 'completed', 'cancelled'
  applications: [ObjectId] (ref: Applications),
  selectedCandidates: [ObjectId] (ref: Users),
  tags: [String],
  createdAt: Date,
  updatedAt: Date,
  views: Number
}
```

### **Applications Collection**
```javascript
{
  _id: ObjectId,
  project: ObjectId (ref: Projects),
  applicant: ObjectId (ref: Users),
  appliedRole: String,
  coverLetter: String,
  proposedBudget: Number,
  status: String, // 'pending', 'accepted', 'rejected', 'withdrawn'
  appliedAt: Date,
  respondedAt: Date,
  notes: String // Internal notes from project poster
}
```

### **Chats Collection**
```javascript
{
  _id: ObjectId,
  participants: [ObjectId] (ref: Users),
  project: ObjectId (ref: Projects), // Optional: if chat is project-specific
  lastMessage: {
    sender: ObjectId (ref: Users),
    content: String,
    timestamp: Date,
    messageType: String // 'text', 'file', 'image'
  },
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### **Messages Collection**
```javascript
{
  _id: ObjectId,
  chat: ObjectId (ref: Chats),
  sender: ObjectId (ref: Users),
  content: String,
  messageType: String, // 'text', 'file', 'image'
  fileUrl: String, // If messageType is 'file' or 'image'
  readBy: [{
    user: ObjectId (ref: Users),
    readAt: Date
  }],
  createdAt: Date,
  editedAt: Date,
  isDeleted: Boolean
}
```

### **Reviews Collection**
```javascript
{
  _id: ObjectId,
  project: ObjectId (ref: Projects),
  reviewer: ObjectId (ref: Users), // Who gave the review
  reviewee: ObjectId (ref: Users), // Who received the review
  rating: Number, // 1-5 stars
  comment: String,
  categories: {
    communication: Number,
    quality: Number,
    timeliness: Number,
    professionalism: Number
  },
  createdAt: Date,
  isVisible: Boolean
}
```

## 🔐 API Endpoints Structure

### **Authentication Routes**
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/verify-token` - Verify JWT token
- `POST /api/auth/forgot-password` - Password reset request
- `POST /api/auth/reset-password` - Password reset

### **User Routes**
- `GET /api/users/profile` - Get current user profile
- `PUT /api/users/profile` - Update user profile
- `POST /api/users/upload-avatar` - Upload profile picture
- `GET /api/users/:id` - Get public user profile
- `GET /api/users/search` - Search users by role/location

### **Project Routes**
- `GET /api/projects` - Get all projects (with filters)
- `POST /api/projects` - Create new project
- `GET /api/projects/:id` - Get specific project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project
- `GET /api/projects/my-projects` - Get user's projects

### **Application Routes**
- `POST /api/applications` - Submit application
- `GET /api/applications/received` - Get received applications
- `GET /api/applications/sent` - Get sent applications
- `PUT /api/applications/:id/status` - Update application status

### **Chat Routes**
- `GET /api/chats` - Get user's chats
- `POST /api/chats` - Create new chat
- `GET /api/chats/:id/messages` - Get chat messages
- `POST /api/chats/:id/messages` - Send message

### **Review Routes**
- `POST /api/reviews` - Submit review
- `GET /api/reviews/user/:id` - Get user's reviews

## 🚀 Performance & Scalability Considerations

### **Database Optimization**
- Compound indexes on frequently queried fields
- Pagination for large data sets
- Aggregation pipelines for complex analytics
- Database connection pooling

### **Caching Strategy**
- Redis for session storage and frequently accessed data
- Browser caching for static assets
- CDN for media files

### **Security Measures**
- JWT with refresh token rotation
- Rate limiting on API endpoints
- Input validation and sanitization
- CORS configuration
- Helmet for security headers
- File upload validation and size limits

### **Monitoring & Logging**
- Winston for application logging
- Error tracking with Sentry (optional)
- Performance monitoring
- API response time tracking

## 🔄 Real-time Features
- Socket.io for instant messaging
- Live notifications for new applications
- Real-time project status updates
- Online status indicators

This architecture provides a solid foundation for building a scalable, secure, and feature-rich collaborative filmmaking platform.
