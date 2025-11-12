# Research Tracker Frontend

A modern, responsive React frontend for the Research Project Tracker System.

## 🚀 Tech Stack

- **React 18** - UI Library
- **Vite** - Build Tool & Dev Server
- **React Router DOM 6** - Client-side Routing
- **TailwindCSS** - Utility-first CSS Framework
- **Axios** - HTTP Client
- **React Hot Toast** - Toast Notifications
- **React Icons** - Icon Library
- **Recharts** - Data Visualization
- **Context API** - State Management

## 📋 Features

### Authentication & Authorization
- ✅ JWT-based authentication
- ✅ Role-based access control (ADMIN, PI, MEMBER, VIEWER)
- ✅ Protected routes
- ✅ Automatic token refresh handling
- ✅ Persistent login state

### User Interface
- ✅ Dark/Light mode toggle
- ✅ Responsive design (mobile-first)
- ✅ Modern gradient UI
- ✅ Toast notifications
- ✅ Loading states
- ✅ Error handling

### Dashboard
- ✅ Role-specific dashboards
- ✅ Statistics cards
- ✅ Project status charts
- ✅ Quick actions

### Project Management
- ✅ Create, read, update, delete projects
- ✅ Filter by status
- ✅ View project details
- ✅ Role-based permissions

### Additional Features
- ✅ User profile page
- ✅ Milestone tracking
- ✅ Document management
- ✅ User management (Admin only)

## 🛠️ Installation

### Prerequisites
- Node.js 18+ and npm
- Backend API running on `http://localhost:8080`

### Setup

1. **Install dependencies:**
```bash
cd frontend
npm install
```

2. **Start development server:**
```bash
npm run dev
```

The app will open at `http://localhost:3000`

## 📁 Project Structure

```
src/
├── api/                    # API service layer
│   ├── axios.js           # Axios configuration & interceptors
│   ├── authService.js     # Authentication APIs
│   ├── projectService.js  # Project APIs
│   ├── milestoneService.js# Milestone APIs
│   ├── documentService.js # Document APIs
│   └── userService.js     # User APIs
│
├── components/            # Reusable components
│   ├── Layout.jsx        # Main layout wrapper
│   ├── Navbar.jsx        # Top navigation bar
│   ├── Sidebar.jsx       # Side navigation menu
│   ├── Card.jsx          # Card components
│   ├── StatCard.jsx      # Statistics card
│   ├── Loading.jsx       # Loading spinner
│   └── ProtectedRoute.jsx# Route protection HOC
│
├── context/               # React Context
│   ├── AuthContext.jsx   # Authentication state
│   └── ThemeContext.jsx  # Theme (dark/light) state
│
├── pages/                 # Page components
│   ├── Auth/
│   │   ├── Login.jsx
│   │   └── Signup.jsx
│   ├── Dashboard/
│   │   ├── Dashboard.jsx
│   │   └── AdminDashboard.jsx
│   ├── Projects/
│   │   └── ProjectList.jsx
│   └── Users/
│       └── Profile.jsx
│
├── App.jsx               # Main app component & routing
├── main.jsx              # App entry point
└── index.css             # Global styles & Tailwind imports
```

## 🔐 Authentication Flow

1. **User visits the app** → Redirected to `/login` if not authenticated
2. **User logs in** → JWT token stored in `localStorage`
3. **Axios interceptor** → Automatically adds token to all API requests
4. **Token expires** → User redirected to login, token cleared
5. **User logs out** → Token removed, redirected to login

## 🎨 Theming

The app supports dark and light modes:
- Toggle button in the navbar
- Preference saved to `localStorage`
- Auto-detects system preference on first visit

## 🔑 Role-Based Access

| Feature | ADMIN | PI | MEMBER | VIEWER |
|---------|-------|----|----|--------|
| View Projects | ✅ | ✅ | ✅ | ✅ |
| Create Projects | ✅ | ✅ | ❌ | ❌ |
| Edit Projects | ✅ | ✅ (own) | ❌ | ❌ |
| Delete Projects | ✅ | ❌ | ❌ | ❌ |
| Manage Users | ✅ | ❌ | ❌ | ❌ |
| Add Milestones | ✅ | ✅ | ✅ | ❌ |
| Upload Documents | ✅ | ✅ | ✅ | ❌ |

## 🌐 API Integration

The frontend connects to the backend API at `http://localhost:8080/api`.

### Key Endpoints Used:
- `POST /auth/signup` - User registration
- `POST /auth/login` - User login
- `GET /users/me` - Get current user
- `GET /projects` - Get all projects
- `POST /projects` - Create project
- `GET /milestones/project/:id` - Get project milestones
- `POST /documents` - Upload document

## 🚧 Environment Variables

Create a `.env` file in the frontend directory (optional):

```env
VITE_API_URL=http://localhost:8080/api
```

## 📦 Build for Production

```bash
npm run build
```

The build output will be in the `dist/` folder.

### Preview production build:
```bash
npm run preview
```

## 🎯 Key Features Implemented

### 1. Authentication System
- JWT token management
- Auto-redirect on expiration
- Persistent sessions

### 2. Protected Routes
- Role-based route access
- Automatic redirects
- Loading states during auth check

### 3. Responsive Design
- Mobile-first approach
- Collapsible sidebar
- Adaptive layouts

### 4. Toast Notifications
- Success/error messages
- Auto-dismiss
- Custom styling

### 5. Dark Mode
- System preference detection
- Manual toggle
- Persistent choice

## 🐛 Common Issues

### Issue: Cannot connect to backend
**Solution:** Ensure the Spring Boot backend is running on port 8080.

### Issue: CORS errors
**Solution:** Backend should have CORS configured for `http://localhost:3000`.

### Issue: Token expiration
**Solution:** Tokens expire after 24 hours. User will be auto-redirected to login.

## 📝 Development Notes

### Adding New Pages:
1. Create component in `src/pages/`
2. Add route in `src/App.jsx`
3. Add navigation link in `src/components/Sidebar.jsx`

### Adding New API Calls:
1. Add function to appropriate service in `src/api/`
2. Use the service in your component
3. Handle loading and error states

### Styling Guidelines:
- Use Tailwind utility classes
- Follow dark mode patterns (`dark:`)
- Use provided color palette (primary-*)
- Maintain responsive design (`sm:`, `md:`, `lg:`)

## 🤝 Contributing

1. Follow the existing code structure
2. Use TypeScript types if adding TS files
3. Test on both light and dark modes
4. Ensure responsive design
5. Add proper error handling

## 📄 License

This project is part of the Research Project Tracker System.

## 🔗 Related

- Backend API: Spring Boot + MySQL
- Documentation: See `API_DOCUMENTATION.md` in backend

---

**Built with ❤️ using React + Vite + TailwindCSS**
