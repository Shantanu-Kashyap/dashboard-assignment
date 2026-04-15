# User Management System - MERN Application

A complete **MERN** (MongoDB, Express, React, Node.js) full-stack User Management System with Role-Based Access Control (RBAC), JWT authentication, and comprehensive admin features.

---

## 🎯 Features

### ✅ Authentication & Security
- **User Registration & Login** with JWT tokens (7-day access, 30-day refresh)
- **Password Hashing** with bcryptjs
- **Token Refresh** mechanism for secure sessions
- **localStorage** token persistence
- **CORS** protection

### ✅ Role-Based Access Control (RBAC)
Three user roles with specific permissions:
- **Admin**: Full system access, create/edit/delete users, view all users, manage roles
- **Manager**: User management access, edit non-admin users, view all users
- **User**: Self-profile management only, cannot view/edit other users

### ✅ User Management Features
- **Create Users** (Admin only)
- **View All Users** with pagination, search, filtering
- **Edit User Details** (role and status)
- **Deactivate Users** (soft delete)
- **User Profiles** with audit trail (created by, updated by, timestamps)

### ✅ User Profile Management
- **Edit Profile** (name, email)
- **Change Password** verification
- **Avatar Upload** (JPEG, PNG, GIF - max 5MB)
- **Profile Avatar Display**

### ✅ Dashboard Features
- **Regular User Dashboard**: Welcome message, quick profile access
- **Admin/Manager Dashboard**: Statistics, recent users table, quick actions
- **Stats Display**: Total users, active users, admin count, manager count

### ✅ UI/UX Features
- **Toast Notifications** (success, error, warning, info)
- **Form Validation** with real-time error messages
- **Confirmation Dialogs** for destructive actions
- **Responsive Design** (mobile, tablet, desktop)
- **Beautiful Gradients** and modern styling
- **Loading States** on buttons and pages

---

## 🏗️ Project Structure

```
Project/
├── backend/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── models/
│   │   └── User.js              # Mongoose User schema
│   ├── controllers/
│   │   ├── authController.js    # Auth logic (register, login)
│   │   └── userController.js    # User CRUD & management
│   ├── middleware/
│   │   ├── auth.js              # JWT verification
│   │   └── upload.js            # Multer file upload
│   ├── routes/
│   │   ├── auth.js              # Auth endpoints
│   │   └── users.js             # User CRUD endpoints
│   ├── uploads/
│   │   └── avatars/             # User avatar storage
│   ├── .env                     # Environment variables
│   ├── server.js                # Express app entry
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── redux/
│   │   │   ├── store.js         # Redux store setup
│   │   │   └── slices/
│   │   │       ├── authSlice.js     # Auth state
│   │   │       ├── userSlice.js     # User state
│   │   │       └── uiSlice.js       # UI state
│   │   ├── context/
│   │   │   └── ToastContext.jsx # Toast notifications
│   │   ├── services/
│   │   │   └── apiClient.js     # Axios client with JW T
│   │   ├── components/
│   │   │   ├── Header.jsx       # Top header
│   │   │   ├── Sidebar.jsx      # Left sidebar nav
│   │   │   ├── Layout.jsx       # Layout wrapper
│   │   │   ├── Toast.jsx        # Toast display
│   │   │   ├── ConfirmDialog.jsx # Delete confirmation
│   │   │   └── ProtectedRoute.jsx # Protected route wrapper
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx         # Login form
│   │   │   ├── RegisterPage.jsx      # Register form
│   │   │   ├── DashboardPage.jsx     # User dashboard
│   │   │   ├── AdminDashboard.jsx    # Admin/Manager dashboard
│   │   │   ├── UserListPage.jsx      # User list with CRUD
│   │   │   ├── UserDetailPage.jsx    # User detail & edit
│   │   │   └── ProfilePage.jsx       # user profile & avatar
│   │   ├── App.jsx              # Main app & routing
│   │   ├── main.jsx             # React entry
│   │   ├── index.css            # Global styles
│   │   └── vite.config.js
│   ├── .env                     # Environment variables
│   ├── tailwind.config.js       # Tailwind CSS config
│   ├── postcss.config.js        # PostCSS config
│   └── package.json
│
├── .gitignore                   # Git ignore rules
└── README.md                    # This file
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18+
- **MongoDB** (local or Atlas cloud)
- **npm** package manager
- **Git**

### Installation

#### 1. Clone & Setup
```bash
# Navigate to project
cd Project

# Backend setup
cd backend
npm install
# Create .env file (see .env.example)
npm start

# Frontend setup (in new terminal)
cd frontend
npm install
npm run dev
```

#### 2. Environment Variables

**backend/.env**
```env
# MongoDB
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname

# JWT Secrets
JWT_SECRET=your_jwt_secret_key_here
JWT_REFRESH_SECRET=your_refresh_secret_key_here
JWT_EXPIRE=7d
JWT_REFRESH_EXPIRE=30d

# Server
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173

# File Upload
MAX_FILE_SIZE=5242880
UPLOAD_DIR=uploads/avatars
```

**frontend/.env**
```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_APP_NAME=User Manager
```

#### 3. Start Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm start
# Output: ✓ Server running on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
# Output: Local: http://localhost:5173
```

---

## 👥 How to Use Admin/Manager Features

### Access Admin Dashboard

**Admin/Manager users automatically get:**
1. **Admin Dashboard** link in sidebar
2. **User Management** option
3. **Statistics** on the dashboard

### Create an Admin User

#### Method 1: During Registration (First User)
If no users exist, register first user and manually promote in DB:

```javascript
// In MongoDB
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

#### Method 2: Use User Management UI
1. Login as existing admin
2. Click **"User Management"** in sidebar
3. Click **"+ Create User"**
4. Fill form:
   - Name: "Admin User"
   - Email: "admin@example.com"
   - Password: "securePass123"
   - Role: **"Admin"** ← Select this
   - Status: "Active"
5. Click **"Create User"**

#### Method 3: Direct MongoDB Insert
```javascript
db.users.insertOne({
  name: "Admin User",
  email: "admin@example.com",
  password: "$2b$10$...", // bcrypt hashed password
  role: "admin",
  status: "active",
  createdAt: new Date(),
  updatedAt: new Date()
})
```

### Admin Dashboard Features

**Dashboard Path:** `/admin/dashboard`

**What You See:**
- 📊 Total Users count
- ✓ Active Users count
- 👑 Administrators count
- 📋 Managers count
- Recent Users table (latest 5 users)
- Quick action buttons

**What You Can Do:**
- View system statistics
- See recent user registrations
- Access **User Management** page
- Access **My Profile** page
- (Analytics coming soon)

### User Management Features

**Page Path:** `/admin/users`

**Search & Filter:**
- 🔍 Search by name or email (real-time)
- Filter by Role (Admin, Manager, User)
- Filter by Status (Active, Inactive)

**User List Actions:**
- ✏️ **View** - Click name to see full details
- 🗑️ **Deactivate** - Soft delete (non-reversible)
- ➕ **Create User** - Add new user with role

**User Detail Page:**
- View all user information
- View audit trail (who created, who updated, when)
- Edit user details
- Change user role and status

---

## 🔐 Authentication Flow

### Registration
```
User fills form → Validation → Password hash (bcrypt) 
  → DB save → JWT generation → localStorage save 
  → Redirect to dashboard
```

### Login
```
Email + Password → Validation → Password match check 
  → JWTs generated → localStorage save 
  → Auto-redirect dashboard → Try access protected route 
  → JWT verified in header → Allow access
```

### Token Refresh
```
Access Token expires → Response interceptor catches 401 
  → Refresh token sent to backend 
  → New access token generated 
  → Failed request retried with new token 
  → Or logout if refresh fails
```

---

## 🔑 API Endpoints

### Auth Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/auth/refresh` | Refresh access token |
| GET | `/api/auth/me` | Get current user |

### User Endpoints
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/users` | Admin/Manager | Get all users (paginated) |
| GET | `/api/users/:id` | Admin/Manager | Get user details |
| POST | `/api/users` | Admin | Create user |
| PUT | `/api/users/:id` | Admin | Update user |
| DELETE | `/api/users/:id` | Admin | Soft delete user |
| GET | `/api/users/profile` | Any | Get own profile |
| PUT | `/api/users/:id/avatar` | Admin/Manager | Upload avatar |

---

## 💾 Database Schema

### User Model
```javascript
{
  name: String,                    // User full name
  email: String (unique),          // Email address
  password: String (hashed),       // bcrypt hashed
  role: String (admin/manager/user), // User role
  status: String (active/inactive), // Account status
  avatar: String,                  // Avatar URL/path
  createdAt: Date,                 // Creation timestamp
  updatedAt: Date,                 // Update timestamp
  createdBy: { type: ObjectId },   // Admin who created
  updatedBy: { type: ObjectId }    // Admin who updated
}
```

---

## 🎨 Styling & Design

### Color Scheme
- **Blue**: Primary actions, headers
- **Green**: Success, Create operations
- **Red**: Danger, Delete operations
- **Purple**: Admin specific
- **Orange**: Manager specific

### Responsive
- ✅ Mobile (320px+)
- ✅ Tablet (768px+)
- ✅ Desktop (1024px+)

---

## 📱 User Roles & Permissions

### User Role
| Feature | View | Create | Edit | Delete |
|---------|------|--------|------|--------|
| Own Profile | ✅ | ❌ | ✅ | ❌ |
| Other Users | ❌ | ❌ | ❌ | ❌ |
| Dashboard | ✅ | ❌ | ❌ | ❌ |
| User List | ❌ | ❌ | ❌ | ❌ |

### Manager Role
| Feature | View | Create | Edit | Delete |
|---------|------|--------|------|--------|
| Own Profile | ✅ | ❌ | ✅ | ❌ |
| Other Users | ✅ | ❌ | ✅ | ❌ |
| Dashboard | ✅ | ❌ | ❌ | ❌ |
| User List | ✅ | ❌ | ✅ | ❌ |
| Admin Users | ✅ | ❌ | ❌ | ❌ |

### Admin Role
| Feature | View | Create | Edit | Delete |
|---------|------|--------|------|--------|
| Own Profile | ✅ | ❌ | ✅ | ❌ |
| All Users | ✅ | ✅ | ✅ | ✅ |
| Roles | ✅ | ✅ | ✅ | ❌ |
| Dashboard | ✅ | ❌ | ❌ | ❌ |
| Statistics | ✅ | ❌ | ❌ | ❌ |

---

## 🚨 Error Handling

### Client-Side
- Form validation with real-time feedback
- Toast notifications for all operations
- Confirmation dialogs before deletions
- Loading states on buttons

### Server-Side
- Input validation
- JWT verification
- Role-based authorization
- Error messages returned in responses
- 401 Unauthorized handling

---

## 🔄 State Management (Redux)

### Auth Slice
- User data storage
- Token management
- Login/Register/Logout
- Auto-load from localStorage

### User Slice
- All users list
- Pagination info
- Selected user details
- CRUD operation states

### UI Slice
- Sidebar toggle
- Theme settings
- Notifications

---

## 📦 Dependencies

### Backend
- **express** - Framework
- **mongoose** - MongoDB ODM
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT tokens
- **multer** - File upload
- **cors** - Cross-origin requests
- **dotenv** - Environment variables

### Frontend
- **react** - UI library
- **react-router-dom** - Routing
- **redux-toolkit** - State management
- **axios** - HTTP client
- **react-hook-form** - Form handling
- **tailwindcss** - Styling

---

## 🐛 Troubleshooting

### CORS Errors
**Problem:** "CORS policy: Response to preflight..."
**Solution:** Check `CORS_ORIGIN` in backend `.env` matches frontend URL

### JWT Errors
**Problem:** "jwt malformed" or "jwt expired"
**Solution:** Clear localStorage and login again

### MongoDB Connection
**Problem:** "MongooseError: Cannot connect"
**Solution:** 
- Verify MongoDB Atlas credentials
- Check IP whitelist (add your IP)
- Verify `MONGO_URI` in .env

---

## 📝 Development Notes

### Best Practices Used
✅ Async/await for promises
✅ Error handling with try-catch
✅ Input validation on both sides
✅ Password hashing before storage
✅ JWT for stateless auth
✅ Redux for centralized state
✅ Protected routes for authorization
✅ Soft deletes for data safety
✅ Audit trails for accountability
✅ Toast notifications for UX

### Code Organization
- Separation of concerns (models, controllers, routes)
- Reusable components
- Centralized API client
- Redux slices for modularity

---

## 🚀 Deployment

### Frontend (Vercel)
```bash
# Build
npm run build

# Deploy to Vercel (automatic from GitHub)
# Set env var: VITE_API_BASE_URL = production API URL
```

### Backend (Render/Railway)
```bash
# Push to GitHub
git push

# Connect repository to Render/Railway
# Set environment variables
# Deploy automatically
```

---

## 📞 Support

For issues or questions:
1. Check this README
2. Review error messages (often descriptive)
3. Check console logs (browser DevTools)
4. Verify .env files are correctly set
5. Clear browser localStorage and retry

---

## 📄 License

This project is provided as-is for educational and assignment purposes.

---

**Happy Coding! 🎉**
