# 🏛️ System Architecture Diagram

## 📐 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         CLIENT APPLICATIONS                          │
│              (Postman, Web App, Mobile App, etc.)                   │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    │ HTTP/HTTPS
                                    │ JSON
                                    ↓
┌─────────────────────────────────────────────────────────────────────┐
│                      SPRING BOOT APPLICATION                         │
│                        (Port 8080)                                   │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │            SECURITY LAYER (Spring Security + JWT)             │  │
│  │                                                                │  │
│  │  ┌────────────────┐  ┌──────────────┐  ┌─────────────────┐  │  │
│  │  │ AuthTokenFilter│  │   JwtUtils   │  │ UserDetailsImpl │  │  │
│  │  │  (JWT Check)   │→ │  (Validate)  │→ │  (Load User)    │  │  │
│  │  └────────────────┘  └──────────────┘  └─────────────────┘  │  │
│  │                                                                │  │
│  │  Authorization: Bearer <JWT_TOKEN>                            │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                    ↓                                 │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                    CONTROLLER LAYER                           │  │
│  │                  (REST API Endpoints)                         │  │
│  │                                                                │  │
│  │  ┌──────────────┐  ┌───────────────┐  ┌──────────────────┐  │  │
│  │  │     Auth     │  │     User      │  │     Project      │  │  │
│  │  │  Controller  │  │  Controller   │  │   Controller     │  │  │
│  │  │              │  │               │  │                  │  │  │
│  │  │ /api/auth/*  │  │ /api/users/*  │  │ /api/projects/*  │  │  │
│  │  └──────────────┘  └───────────────┘  └──────────────────┘  │  │
│  │                                                                │  │
│  │  ┌──────────────┐  ┌───────────────┐                         │  │
│  │  │  Milestone   │  │   Document    │                         │  │
│  │  │  Controller  │  │  Controller   │                         │  │
│  │  │              │  │               │                         │  │
│  │  │/api/.../mile*│  │/api/.../docs* │                         │  │
│  │  └──────────────┘  └───────────────┘                         │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                    ↓                                 │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                     SERVICE LAYER                             │  │
│  │                  (Business Logic + Authorization)             │  │
│  │                                                                │  │
│  │  ┌──────────────┐  ┌───────────────┐  ┌──────────────────┐  │  │
│  │  │     Auth     │  │     User      │  │     Project      │  │  │
│  │  │   Service    │  │   Service     │  │    Service       │  │  │
│  │  │              │  │               │  │                  │  │  │
│  │  │ • signup()   │  │ • getAll()    │  │ • create()       │  │  │
│  │  │ • login()    │  │ • getById()   │  │ • update()       │  │  │
│  │  │ • JWT gen.   │  │ • delete()    │  │ • delete()       │  │  │
│  │  └──────────────┘  └───────────────┘  └──────────────────┘  │  │
│  │                                                                │  │
│  │  ┌──────────────┐  ┌───────────────┐                         │  │
│  │  │  Milestone   │  │   Document    │                         │  │
│  │  │   Service    │  │   Service     │                         │  │
│  │  │              │  │               │                         │  │
│  │  │ • create()   │  │ • upload()    │                         │  │
│  │  │ • update()   │  │ • getAll()    │                         │  │
│  │  │ • toggle()   │  │ • delete()    │                         │  │
│  │  └──────────────┘  └───────────────┘                         │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                    ↓                                 │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                   REPOSITORY LAYER                            │  │
│  │                  (Spring Data JPA)                            │  │
│  │                                                                │  │
│  │  ┌──────────────┐  ┌───────────────┐  ┌──────────────────┐  │  │
│  │  │     User     │  │    Project    │  │   Milestone      │  │  │
│  │  │  Repository  │  │  Repository   │  │   Repository     │  │  │
│  │  │              │  │               │  │                  │  │  │
│  │  │ JpaRepository│  │ JpaRepository │  │ JpaRepository    │  │  │
│  │  └──────────────┘  └───────────────┘  └──────────────────┘  │  │
│  │                                                                │  │
│  │  ┌──────────────┐                                             │  │
│  │  │   Document   │                                             │  │
│  │  │  Repository  │                                             │  │
│  │  │              │                                             │  │
│  │  │ JpaRepository│                                             │  │
│  │  └──────────────┘                                             │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                    ↓                                 │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                     ENTITY LAYER                              │  │
│  │                  (JPA Entities + DTOs)                        │  │
│  │                                                                │  │
│  │  ┌──────────────┐  ┌───────────────┐  ┌──────────────────┐  │  │
│  │  │     User     │  │    Project    │  │   Milestone      │  │  │
│  │  │    Entity    │  │    Entity     │  │    Entity        │  │  │
│  │  │              │  │               │  │                  │  │  │
│  │  │ @Entity      │  │ @Entity       │  │ @Entity          │  │  │
│  │  │ @Table       │  │ @ManyToOne    │  │ @ManyToOne       │  │  │
│  │  └──────────────┘  └───────────────┘  └──────────────────┘  │  │
│  │                                                                │  │
│  │  ┌──────────────┐                                             │  │
│  │  │   Document   │                                             │  │
│  │  │    Entity    │                                             │  │
│  │  │              │                                             │  │
│  │  │ @Entity      │                                             │  │
│  │  │ @ManyToOne   │                                             │  │
│  │  └──────────────┘                                             │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                       │
└───────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────┐
│                          MySQL DATABASE                              │
│                       (research_tracker)                             │
│                                                                       │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐           │
│  │  users   │  │ projects │  │milestones│  │documents │           │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘           │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Request Flow Diagram

```
CLIENT REQUEST
    │
    │ POST /api/auth/login
    │ { "username": "admin", "password": "admin123" }
    │
    ↓
┌───────────────────────────────┐
│  1. AuthController            │
│     @PostMapping("/login")    │
└───────────────────────────────┘
    │
    ↓
┌───────────────────────────────┐
│  2. AuthService               │
│     • Validate credentials    │
│     • Generate JWT token      │
└───────────────────────────────┘
    │
    ├──→ AuthenticationManager (Spring Security)
    ├──→ UserDetailsService (Load user)
    └──→ JwtUtils (Generate token)
    │
    ↓
┌───────────────────────────────┐
│  3. Response                  │
│     { "token": "eyJ...",      │
│       "username": "admin",    │
│       "role": "ADMIN" }       │
└───────────────────────────────┘
    │
    ↓
CLIENT RECEIVES JWT TOKEN

───────────────────────────────────

CLIENT REQUEST (With Token)
    │
    │ GET /api/projects
    │ Authorization: Bearer eyJ...
    │
    ↓
┌───────────────────────────────┐
│  1. AuthTokenFilter           │
│     • Extract JWT from header │
│     • Validate token          │
│     • Load user details       │
└───────────────────────────────┘
    │
    ↓
┌───────────────────────────────┐
│  2. SecurityContext           │
│     • Set authentication      │
└───────────────────────────────┘
    │
    ↓
┌───────────────────────────────┐
│  3. ProjectController         │
│     @GetMapping("/projects")  │
└───────────────────────────────┘
    │
    ↓
┌───────────────────────────────┐
│  4. ProjectService            │
│     • Get all projects        │
└───────────────────────────────┘
    │
    ↓
┌───────────────────────────────┐
│  5. ProjectRepository         │
│     findAll()                 │
└───────────────────────────────┘
    │
    ↓
┌───────────────────────────────┐
│  6. MySQL Database            │
│     SELECT * FROM projects    │
└───────────────────────────────┘
    │
    ↓
┌───────────────────────────────┐
│  7. Convert to DTOs           │
│     Project → ProjectDTO      │
└───────────────────────────────┘
    │
    ↓
┌───────────────────────────────┐
│  8. Response                  │
│     [ { "id": "...",          │
│         "title": "...",       │
│         "status": "..." } ]   │
└───────────────────────────────┘
    │
    ↓
CLIENT RECEIVES DATA
```

---

## 🔐 Security Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    SECURITY FLOW                             │
└─────────────────────────────────────────────────────────────┘

1. USER SIGNUP
   ┌──────────┐
   │  Client  │ → POST /api/auth/signup
   └──────────┘   { username, password, fullName, role }
        ↓
   ┌──────────────────┐
   │  AuthController  │ → Validate request
   └──────────────────┘
        ↓
   ┌──────────────────┐
   │   AuthService    │ → Check if username exists
   └──────────────────┘    ↓ No
        ↓                  ↓
   ┌──────────────────┐   BCryptPasswordEncoder
   │  Hash Password   │ → password123 → $2a$10$...
   └──────────────────┘
        ↓
   ┌──────────────────┐
   │  Save to DB      │ → User entity saved
   └──────────────────┘
        ↓
   ┌──────────────────┐
   │    Response      │ → "User registered successfully"
   └──────────────────┘

2. USER LOGIN
   ┌──────────┐
   │  Client  │ → POST /api/auth/login
   └──────────┘   { username, password }
        ↓
   ┌──────────────────┐
   │ AuthManager      │ → Authenticate
   └──────────────────┘
        ↓
   ┌──────────────────┐
   │ UserDetailsService│ → Load user by username
   └──────────────────┘
        ↓
   ┌──────────────────┐
   │ Password Check   │ → Compare hashed password
   └──────────────────┘    ✓ Match
        ↓
   ┌──────────────────┐
   │   JwtUtils       │ → Generate JWT token
   └──────────────────┘   (Valid for 24 hours)
        ↓
   ┌──────────────────┐
   │    Response      │ → { token: "eyJ...", user: {...} }
   └──────────────────┘

3. PROTECTED REQUEST
   ┌──────────┐
   │  Client  │ → GET /api/projects
   └──────────┘   Authorization: Bearer eyJ...
        ↓
   ┌──────────────────┐
   │ AuthTokenFilter  │ → Extract token from header
   └──────────────────┘
        ↓
   ┌──────────────────┐
   │   JwtUtils       │ → Validate token
   └──────────────────┘   ↓ Valid
        ↓                  ↓
   ┌──────────────────┐   Get username from token
   │ UserDetailsService│ → Load user
   └──────────────────┘
        ↓
   ┌──────────────────┐
   │ SecurityContext  │ → Set authentication
   └──────────────────┘
        ↓
   ┌──────────────────┐
   │   Controller     │ → Check @PreAuthorize
   └──────────────────┘   ↓ Authorized
        ↓                  ↓
   ┌──────────────────┐   Execute business logic
   │    Service       │ → Check resource ownership
   └──────────────────┘
        ↓
   ┌──────────────────┐
   │    Response      │ → Return data
   └──────────────────┘
```

---

## 📊 Database Schema

```
┌─────────────────────────────────────────────────────────────┐
│                     DATABASE SCHEMA                          │
└─────────────────────────────────────────────────────────────┘

users
├── id (VARCHAR, PK)
├── username (VARCHAR, UNIQUE)
├── password (VARCHAR)              ← BCrypt hashed
├── full_name (VARCHAR)
├── role (VARCHAR)                  ← ADMIN, PI, MEMBER, VIEWER
└── created_at (DATETIME)

projects
├── id (VARCHAR, PK)
├── title (VARCHAR)
├── summary (TEXT)
├── status (VARCHAR)                ← PLANNING, ACTIVE, etc.
├── pi_id (VARCHAR, FK → users)     ← ManyToOne
├── tags (VARCHAR)
├── start_date (DATE)
├── end_date (DATE)
├── created_at (DATETIME)
└── updated_at (DATETIME)

milestones
├── id (VARCHAR, PK)
├── project_id (VARCHAR, FK → projects)  ← ManyToOne
├── title (VARCHAR)
├── description (TEXT)
├── due_date (DATE)
├── is_completed (BOOLEAN)
└── created_by (VARCHAR, FK → users)     ← ManyToOne

documents
├── id (VARCHAR, PK)
├── project_id (VARCHAR, FK → projects)  ← ManyToOne
├── title (VARCHAR)
├── description (TEXT)
├── url_or_path (VARCHAR)
├── uploaded_by (VARCHAR, FK → users)    ← ManyToOne
└── uploaded_at (DATETIME)

RELATIONSHIPS:
• User (1) ←→ (N) Projects (as PI)
• User (1) ←→ (N) Milestones (as creator)
• User (1) ←→ (N) Documents (as uploader)
• Project (1) ←→ (N) Milestones
• Project (1) ←→ (N) Documents
```

---

## 🎭 Role-Based Access Control

```
┌─────────────────────────────────────────────────────────────┐
│                  RBAC AUTHORIZATION MATRIX                   │
└─────────────────────────────────────────────────────────────┘

                    ADMIN    PI    MEMBER    VIEWER
                    ─────    ──    ──────    ──────
USERS
• View all          ✅       ❌      ❌        ❌
• View one          ✅       ✅      ✅        ✅
• Delete            ✅       ❌      ❌        ❌

PROJECTS
• View all          ✅       ✅      ✅        ✅
• Create            ✅       ✅      ❌        ❌
• Update            ✅     Own+✅    ❌        ❌
• Change status     ✅     Own+✅    ❌        ❌
• Delete            ✅       ❌      ❌        ❌

MILESTONES
• View              ✅       ✅      ✅        ✅
• Create            ✅       ✅      ✅        ❌
• Update            ✅     Own+✅  Own+✅      ❌
• Toggle complete   ✅     Own+✅  Own+✅      ❌
• Delete            ✅     Own+✅  Own+✅      ❌

DOCUMENTS
• View              ✅       ✅      ✅        ✅
• Upload            ✅       ✅      ✅        ❌
• Delete            ✅       ✅      ❌        ❌

Legend:
✅ = Full access
Own+✅ = Access to own resources or project resources
❌ = No access
```

---

## 🔄 Data Flow Example: Creating a Project

```
1. Client sends request:
   ┌────────────────────────────────────────┐
   │ POST /api/projects                     │
   │ Authorization: Bearer eyJ...           │
   │                                        │
   │ {                                      │
   │   "title": "AI Research",              │
   │   "summary": "ML research",            │
   │   "status": "ACTIVE",                  │
   │   "piId": "user-123",                  │
   │   "startDate": "2025-01-01",           │
   │   "endDate": "2025-12-31"              │
   │ }                                      │
   └────────────────────────────────────────┘
            ↓
2. Security check passes
            ↓
3. ProjectController receives request
            ↓
4. @Valid validates ProjectRequest
            ↓
5. ProjectService.createProject()
   ├─→ Check if user has ADMIN or PI role ✓
   ├─→ Fetch PI user from database
   ├─→ Create new Project entity
   ├─→ Set all fields
   ├─→ Generate UUID for ID
   └─→ projectRepository.save()
            ↓
6. JPA persists to MySQL
   INSERT INTO projects (id, title, summary, ...)
   VALUES ('proj-456', 'AI Research', ...)
            ↓
7. Convert Project entity to ProjectDTO
            ↓
8. Return response:
   ┌────────────────────────────────────────┐
   │ HTTP 201 CREATED                       │
   │                                        │
   │ {                                      │
   │   "id": "proj-456",                    │
   │   "title": "AI Research",              │
   │   "status": "ACTIVE",                  │
   │   "pi": {                              │
   │     "id": "user-123",                  │
   │     "username": "john.doe"             │
   │   },                                   │
   │   "createdAt": "2025-11-12T10:30:00"   │
   │ }                                      │
   └────────────────────────────────────────┘
```

---

## 🛡️ Exception Handling Flow

```
┌─────────────────────────────────────────────────────────────┐
│              EXCEPTION HANDLING ARCHITECTURE                 │
└─────────────────────────────────────────────────────────────┘

TRY {
  Controller → Service → Repository → Database
}
CATCH {
  ↓
  ┌──────────────────────────────────────┐
  │  GlobalExceptionHandler              │
  │  (@RestControllerAdvice)             │
  └──────────────────────────────────────┘
       ↓
  Check exception type:
       ↓
  ┌──────────────────────────────────────┐
  │ ResourceNotFoundException?           │
  │ → 404 NOT FOUND                      │
  │ → ErrorResponse with message         │
  └──────────────────────────────────────┘
       ↓
  ┌──────────────────────────────────────┐
  │ UnauthorizedException?               │
  │ → 403 FORBIDDEN                      │
  │ → ErrorResponse with message         │
  └──────────────────────────────────────┘
       ↓
  ┌──────────────────────────────────────┐
  │ MethodArgumentNotValidException?     │
  │ → 400 BAD REQUEST                    │
  │ → ErrorResponse with field errors    │
  └──────────────────────────────────────┘
       ↓
  ┌──────────────────────────────────────┐
  │ AccessDeniedException?               │
  │ → 403 FORBIDDEN                      │
  │ → ErrorResponse                      │
  └──────────────────────────────────────┘
       ↓
  ┌──────────────────────────────────────┐
  │ All other exceptions?                │
  │ → 500 INTERNAL SERVER ERROR          │
  │ → ErrorResponse with message         │
  └──────────────────────────────────────┘
}

ErrorResponse format:
{
  "timestamp": "2025-11-12T10:30:00",
  "status": 404,
  "error": "Not Found",
  "message": "Project not found with id: xyz",
  "path": "/api/projects/xyz"
}
```

---

## 📱 API Endpoint Map

```
BASE URL: http://localhost:8080

/api
 │
 ├── /auth
 │    ├── POST   /signup       (Public)
 │    └── POST   /login        (Public)
 │
 ├── /users
 │    ├── GET    /             (ADMIN)
 │    ├── GET    /me           (Authenticated)
 │    ├── GET    /{id}         (Authenticated)
 │    └── DELETE /{id}         (ADMIN)
 │
 ├── /projects
 │    ├── GET    /             (Authenticated)
 │    ├── GET    /{id}         (Authenticated)
 │    ├── POST   /             (ADMIN, PI)
 │    ├── PUT    /{id}         (ADMIN, PI-owner)
 │    ├── PATCH  /{id}/status  (ADMIN, PI-owner)
 │    └── DELETE /{id}         (ADMIN)
 │
 ├── /projects/{projectId}
 │    ├── /milestones
 │    │    └── GET    /        (Authenticated)
 │    │    └── POST   /        (ADMIN, PI, MEMBER)
 │    │
 │    └── /documents
 │         └── GET    /        (Authenticated)
 │         └── POST   /        (ADMIN, PI, MEMBER)
 │
 ├── /milestones/{id}
 │    ├── GET    /             (Authenticated)
 │    ├── PUT    /             (ADMIN, PI, Creator)
 │    ├── PATCH  /toggle-comp  (ADMIN, PI, Creator)
 │    └── DELETE /             (ADMIN, PI, Creator)
 │
 └── /documents/{id}
      ├── GET    /             (Authenticated)
      └── DELETE /             (ADMIN, PI)
```

---

**This architecture ensures:**
- ✅ Clean separation of concerns
- ✅ Secure authentication & authorization
- ✅ Maintainable and scalable code
- ✅ Production-ready implementation
- ✅ Comprehensive error handling
- ✅ Role-based access control

---

**System Status: 🟢 FULLY OPERATIONAL**
