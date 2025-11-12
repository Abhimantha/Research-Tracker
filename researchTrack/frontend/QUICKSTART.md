# 🚀 Quick Start Guide - Research Tracker Frontend

## Step-by-Step Setup

### 1. Prerequisites Check
Ensure you have:
- ✅ Node.js 18+ installed (`node --version`)
- ✅ npm installed (`npm --version`)
- ✅ Backend running on http://localhost:8080

### 2. Install Dependencies

```bash
cd frontend
npm install
```

This will install all required packages:
- React, React Router, Axios
- TailwindCSS
- React Hot Toast, React Icons
- Recharts

### 3. Start the Development Server

```bash
npm run dev
```

The app will start at: **http://localhost:3000**

### 4. First Time Login

**Option A: Use Existing Admin Account**
If you already created an admin account in the backend:
- Username: `admin`
- Password: `admin123`

**Option B: Create New Account**
1. Click "Sign up" on the login page
2. Fill in your details:
   - Full Name
   - Username
   - Password (min 6 characters)
   - Select Role (VIEWER, MEMBER, PI, or ADMIN)
3. Click "Create Account"
4. Login with your credentials

### 5. Explore the Dashboard

After login, you'll see:
- **Statistics** - Total projects, users, etc.
- **Recent Projects** - Latest project activities
- **Quick Actions** - Create projects, manage users
- **Status Charts** - Visual project distribution

### 6. Create Your First Project

1. Go to **Projects** → **New Project**
2. Fill in project details:
   - Title
   - Description
   - Status (Planning, Active, etc.)
   - Start & End dates
3. Click **Create Project**

## 📱 Navigation Guide

### Sidebar Menu
- **Dashboard** - Overview and statistics
- **Projects** - Manage all projects
- **Milestones** - Track project milestones
- **Documents** - Upload and manage files
- **Users** - User management (Admin only)
- **Profile** - Your account information

### Top Navbar
- **Theme Toggle** - Switch between dark/light mode
- **User Info** - Your username and role
- **Logout** - Sign out of the application

## 🎨 Features by Role

### ADMIN
- ✅ Full system access
- ✅ Manage all users
- ✅ Create/edit/delete any project
- ✅ All milestone and document operations

### PI (Principal Investigator)
- ✅ Create and manage own projects
- ✅ Assign team members
- ✅ Manage project milestones
- ✅ Upload documents

### MEMBER
- ✅ View assigned projects
- ✅ Update milestone status
- ✅ Upload documents
- ❌ Cannot create projects

### VIEWER
- ✅ View all projects (read-only)
- ✅ View milestones and documents
- ❌ No editing permissions

## 🌗 Dark Mode

Toggle between themes using the sun/moon icon in the navbar.
- Your preference is saved automatically
- Works across all pages
- System theme detected on first visit

## 🔧 Configuration

### Change Backend URL
Edit `vite.config.js`:
```js
server: {
  proxy: {
    '/api': {
      target: 'http://your-backend-url:8080',
      changeOrigin: true,
    }
  }
}
```

### Change Port
Edit `vite.config.js`:
```js
server: {
  port: 3001, // Change to your preferred port
}
```

## 📦 Build for Production

```bash
npm run build
```

Output folder: `dist/`

Preview production build:
```bash
npm run preview
```

## 🐛 Troubleshooting

### Problem: "Cannot connect to backend"
**Solution:**
1. Check if backend is running: `http://localhost:8080`
2. Verify backend CORS configuration
3. Check browser console for error details

### Problem: "Unauthorized" after login
**Solution:**
1. Clear browser localStorage
2. Logout and login again
3. Check if backend JWT secret matches

### Problem: Page not loading / white screen
**Solution:**
1. Check browser console for errors
2. Ensure all dependencies are installed (`npm install`)
3. Try clearing cache: `npm run dev -- --force`

### Problem: Styles not applying
**Solution:**
1. Ensure TailwindCSS is properly configured
2. Check if `postcss.config.js` exists
3. Restart dev server

## 📞 API Endpoints Used

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/auth/signup` | POST | Register new user |
| `/api/auth/login` | POST | Login user |
| `/api/users/me` | GET | Get current user |
| `/api/users` | GET | Get all users (Admin) |
| `/api/projects` | GET | Get all projects |
| `/api/projects` | POST | Create project |
| `/api/projects/:id` | GET | Get project details |
| `/api/projects/:id` | PUT | Update project |
| `/api/projects/:id` | DELETE | Delete project |
| `/api/milestones/project/:id` | GET | Get milestones |
| `/api/documents/project/:id` | GET | Get documents |

## 🎯 Next Steps

1. **Explore the Dashboard** - Familiarize yourself with the UI
2. **Create Test Projects** - Try creating different types of projects
3. **Test Role Permissions** - Create users with different roles
4. **Customize Styling** - Modify TailwindCSS classes as needed
5. **Add Features** - Extend with your own components

## 💡 Tips

- Use **Ctrl+Shift+I** to open browser DevTools
- Check **Console** tab for JavaScript errors
- Use **Network** tab to debug API calls
- Enable **React DevTools** extension for debugging

## 🎉 You're All Set!

The Research Tracker frontend is now ready to use. Start managing your research projects with ease!

---

Need help? Check:
- Frontend README.md for detailed docs
- Backend API_DOCUMENTATION.md for API details
- Browser console for error messages
