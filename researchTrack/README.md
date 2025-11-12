# Research Project Tracker - Backend System

A complete, production-ready Spring Boot + MySQL backend system for tracking academic research projects, milestones, and documents with JWT authentication and role-based access control.

## 🎯 Features

- **JWT Authentication & Authorization**
- **Role-Based Access Control** (ADMIN, PI, MEMBER, VIEWER)
- **Project Management** with full CRUD operations
- **Milestone Tracking** with completion status
- **Document Management** with upload tracking
- **User Management** with role assignment
- **Exception Handling** with proper error responses
- **MySQL Database** integration with JPA/Hibernate
- **No Lombok** - All getters/setters manually implemented

## 🧩 Tech Stack

- **Spring Boot 3.5.7**
- **Java 17**
- **Spring Web**
- **Spring Data JPA**
- **Spring Security with JWT**
- **MySQL 8.0+**
- **Maven**

## 📦 Package Structure

```
com.ijse.researchtrack
├── auth/               # Authentication (Login, Signup)
├── project/            # Project management
├── milestone/          # Milestone tracking
├── document/           # Document management
├── user/               # User management
├── config/             # Security & JWT configuration
└── common/             # Enums, Exceptions, Global handlers
```

## 🚀 Setup Instructions

### 1. Database Setup

Create a MySQL database:

```sql
CREATE DATABASE research_tracker;
```

Or run the provided SQL script:

```bash
mysql -u root -p < database-setup.sql
```

### 2. Configure Application Properties

Update `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/research_tracker
spring.datasource.username=YOUR_MYSQL_USERNAME
spring.datasource.password=YOUR_MYSQL_PASSWORD
jwt.secret=YOUR_SECRET_KEY_HERE
```

**Important**: Change the JWT secret to a secure random string (at least 64 characters for HS256).

### 3. Build the Project

```bash
./mvnw clean install
```

Or on Windows:

```cmd
mvnw.cmd clean install
```

### 4. Run the Application

```bash
./mvnw spring-boot:run
```

Or on Windows:

```cmd
mvnw.cmd spring-boot:run
```

The application will start on `http://localhost:8080`

## 📡 API Endpoints

### Authentication

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/signup` | Register new user | Public |
| POST | `/api/auth/login` | Login and get JWT | Public |

### Users

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/users` | Get all users | ADMIN |
| GET | `/api/users/{id}` | Get user by ID | Authenticated |
| GET | `/api/users/me` | Get current user | Authenticated |
| DELETE | `/api/users/{id}` | Delete user | ADMIN |

### Projects

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/projects` | Get all projects | Authenticated |
| GET | `/api/projects/{id}` | Get project by ID | Authenticated |
| POST | `/api/projects` | Create project | ADMIN, PI |
| PUT | `/api/projects/{id}` | Update project | ADMIN, PI (owner) |
| PATCH | `/api/projects/{id}/status` | Update status | ADMIN, PI (owner) |
| DELETE | `/api/projects/{id}` | Delete project | ADMIN |

### Milestones

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/projects/{projectId}/milestones` | Get milestones | Authenticated |
| GET | `/api/milestones/{id}` | Get milestone by ID | Authenticated |
| POST | `/api/projects/{projectId}/milestones` | Create milestone | ADMIN, PI, MEMBER |
| PUT | `/api/milestones/{id}` | Update milestone | ADMIN, PI, Creator |
| PATCH | `/api/milestones/{id}/toggle-completion` | Toggle completion | ADMIN, PI, Creator |
| DELETE | `/api/milestones/{id}` | Delete milestone | ADMIN, PI, Creator |

### Documents

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/projects/{projectId}/documents` | Get documents | Authenticated |
| GET | `/api/documents/{id}` | Get document by ID | Authenticated |
| POST | `/api/projects/{projectId}/documents` | Upload document | ADMIN, PI, MEMBER |
| DELETE | `/api/documents/{id}` | Delete document | ADMIN, PI |

## 📝 Request/Response Examples

### 1. Signup

**Request:**
```json
POST /api/auth/signup
{
  "username": "john.doe",
  "password": "password123",
  "fullName": "John Doe",
  "role": "MEMBER"
}
```

**Response:**
```json
{
  "message": "User registered successfully"
}
```

### 2. Login

**Request:**
```json
POST /api/auth/login
{
  "username": "john.doe",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "type": "Bearer",
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "username": "john.doe",
  "fullName": "John Doe",
  "role": "MEMBER"
}
```

### 3. Create Project

**Request:**
```json
POST /api/projects
Authorization: Bearer <JWT_TOKEN>

{
  "title": "AI Research Project",
  "summary": "Research on machine learning algorithms",
  "status": "ACTIVE",
  "piId": "550e8400-e29b-41d4-a716-446655440000",
  "tags": "AI, Machine Learning, Research",
  "startDate": "2025-01-01",
  "endDate": "2025-12-31"
}
```

### 4. Create Milestone

**Request:**
```json
POST /api/projects/{projectId}/milestones
Authorization: Bearer <JWT_TOKEN>

{
  "title": "Literature Review",
  "description": "Complete literature review on ML algorithms",
  "dueDate": "2025-03-31"
}
```

### 5. Upload Document

**Request:**
```json
POST /api/projects/{projectId}/documents
Authorization: Bearer <JWT_TOKEN>

{
  "title": "Research Paper Draft",
  "description": "First draft of the research paper",
  "urlOrPath": "https://drive.google.com/file/d/abc123"
}
```

## 🔒 Security & Authorization

### Role Hierarchy

1. **ADMIN** - Full system access
2. **PI** (Principal Investigator) - Manage own projects
3. **MEMBER** - Create milestones & upload documents
4. **VIEWER** - Read-only access

### Authorization Rules

- **Projects**: ADMIN and PI can create; only ADMIN can delete
- **Milestones**: ADMIN, PI, MEMBER can create; creator/PI/ADMIN can modify
- **Documents**: ADMIN, PI, MEMBER can upload; ADMIN/PI can delete
- **Users**: Only ADMIN can view all users and delete users

## 🧪 Testing with Postman/cURL

### 1. Register a user
```bash
curl -X POST http://localhost:8080/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "admin123",
    "fullName": "Admin User",
    "role": "ADMIN"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "admin123"
  }'
```

### 3. Use the JWT token in subsequent requests
```bash
curl -X GET http://localhost:8080/api/projects \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 🗄️ Database Schema

The application automatically creates these tables:

- **users** - User accounts with roles
- **projects** - Research projects
- **milestones** - Project milestones
- **documents** - Project documents

All relationships and constraints are managed by JPA/Hibernate.

## ⚠️ Important Notes

1. **JWT Secret**: Change the `jwt.secret` in `application.properties` to a secure random string
2. **Database**: Ensure MySQL is running and accessible
3. **Port**: Default port is 8080, change in `application.properties` if needed
4. **CORS**: Currently allows all origins (`*`), configure appropriately for production
5. **Password**: All passwords are hashed using BCrypt

## 🐛 Troubleshooting

### MySQL Connection Issues
- Verify MySQL is running: `sudo service mysql status`
- Check username/password in `application.properties`
- Ensure database `research_tracker` exists

### JWT Token Issues
- Ensure JWT secret is at least 64 characters
- Check token expiration (default: 24 hours)
- Verify token is sent in `Authorization: Bearer <token>` format

### Build Issues
- Run `./mvnw clean install` to refresh dependencies
- Check Java version: `java -version` (should be 17+)

## 📚 Additional Resources

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Spring Security Reference](https://docs.spring.io/spring-security/reference/)
- [JWT Introduction](https://jwt.io/introduction)

## ✅ System Status

- ✅ All entities created with manual getters/setters
- ✅ JWT authentication implemented
- ✅ Role-based authorization configured
- ✅ CRUD operations for all modules
- ✅ Exception handling with error responses
- ✅ MySQL integration ready
- ✅ Production-ready architecture

## 🎓 Author

Research Tracker System - Educational Institute Project

---

**Happy Coding! 🚀**
