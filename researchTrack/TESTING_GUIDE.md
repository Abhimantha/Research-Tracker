# 🧪 Testing Guide

## Complete Testing Workflow for Research Tracker API

---

## 🚀 Prerequisites

1. ✅ Application is running on `http://localhost:8080`
2. ✅ MySQL database is set up
3. ✅ Postman installed (or use cURL)

---

## 📝 Test Scenario 1: Complete User Journey

### Step 1: Create Admin User

**Request:**
```bash
POST http://localhost:8080/api/auth/signup
Content-Type: application/json

{
  "username": "admin",
  "password": "admin123",
  "fullName": "System Administrator",
  "role": "ADMIN"
}
```

**Expected Response: 200 OK**
```json
{
  "message": "User registered successfully"
}
```

### Step 2: Login as Admin

**Request:**
```bash
POST http://localhost:8080/api/auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "admin123"
}
```

**Expected Response: 200 OK**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "type": "Bearer",
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "username": "admin",
  "fullName": "System Administrator",
  "role": "ADMIN"
}
```

**📌 Save the token! You'll need it for all subsequent requests.**

### Step 3: Create a PI User

**Request:**
```bash
POST http://localhost:8080/api/auth/signup
Content-Type: application/json

{
  "username": "pi.user",
  "password": "pi123",
  "fullName": "Principal Investigator",
  "role": "PI"
}
```

### Step 4: Create a Member User

**Request:**
```bash
POST http://localhost:8080/api/auth/signup
Content-Type: application/json

{
  "username": "member.user",
  "password": "member123",
  "fullName": "Team Member",
  "role": "MEMBER"
}
```

### Step 5: Get All Users (ADMIN Only)

**Request:**
```bash
GET http://localhost:8080/api/users
Authorization: Bearer YOUR_ADMIN_TOKEN
```

**Expected Response: 200 OK**
```json
[
  {
    "id": "...",
    "username": "admin",
    "fullName": "System Administrator",
    "role": "ADMIN",
    "createdAt": "2025-11-12T10:00:00"
  },
  {
    "id": "...",
    "username": "pi.user",
    "fullName": "Principal Investigator",
    "role": "PI",
    "createdAt": "2025-11-12T10:05:00"
  }
]
```

### Step 6: Login as PI User

**Request:**
```bash
POST http://localhost:8080/api/auth/login
Content-Type: application/json

{
  "username": "pi.user",
  "password": "pi123"
}
```

**📌 Save PI user's token and user ID**

### Step 7: Create a Project (as PI)

**Request:**
```bash
POST http://localhost:8080/api/projects
Authorization: Bearer PI_USER_TOKEN
Content-Type: application/json

{
  "title": "AI-Powered Learning System",
  "summary": "Developing an intelligent tutoring system using machine learning",
  "status": "ACTIVE",
  "piId": "PI_USER_ID",
  "tags": "AI, Machine Learning, Education",
  "startDate": "2025-01-01",
  "endDate": "2025-12-31"
}
```

**Expected Response: 201 CREATED**
```json
{
  "id": "project-123",
  "title": "AI-Powered Learning System",
  "summary": "Developing an intelligent tutoring system...",
  "status": "ACTIVE",
  "pi": {
    "id": "pi-user-id",
    "username": "pi.user",
    "fullName": "Principal Investigator",
    "role": "PI"
  },
  "tags": "AI, Machine Learning, Education",
  "startDate": "2025-01-01",
  "endDate": "2025-12-31",
  "createdAt": "2025-11-12T10:30:00",
  "updatedAt": "2025-11-12T10:30:00"
}
```

**📌 Save project ID**

### Step 8: Get All Projects

**Request:**
```bash
GET http://localhost:8080/api/projects
Authorization: Bearer ANY_USER_TOKEN
```

**Expected Response: 200 OK**
```json
[
  {
    "id": "project-123",
    "title": "AI-Powered Learning System",
    "status": "ACTIVE",
    "pi": {...},
    ...
  }
]
```

### Step 9: Create a Milestone (as MEMBER)

First, login as member user and get token.

**Request:**
```bash
POST http://localhost:8080/api/projects/project-123/milestones
Authorization: Bearer MEMBER_USER_TOKEN
Content-Type: application/json

{
  "title": "Literature Review Completion",
  "description": "Complete comprehensive literature review of ML in education",
  "dueDate": "2025-03-31"
}
```

**Expected Response: 201 CREATED**
```json
{
  "id": "milestone-456",
  "projectId": "project-123",
  "title": "Literature Review Completion",
  "description": "Complete comprehensive literature review...",
  "dueDate": "2025-03-31",
  "isCompleted": false,
  "createdBy": {
    "id": "member-user-id",
    "username": "member.user",
    "fullName": "Team Member",
    "role": "MEMBER"
  }
}
```

### Step 10: Upload a Document

**Request:**
```bash
POST http://localhost:8080/api/projects/project-123/documents
Authorization: Bearer MEMBER_USER_TOKEN
Content-Type: application/json

{
  "title": "Research Proposal",
  "description": "Initial research proposal document",
  "urlOrPath": "https://drive.google.com/file/d/abc123xyz"
}
```

**Expected Response: 201 CREATED**
```json
{
  "id": "doc-789",
  "projectId": "project-123",
  "title": "Research Proposal",
  "description": "Initial research proposal document",
  "urlOrPath": "https://drive.google.com/file/d/abc123xyz",
  "uploadedBy": {
    "id": "member-user-id",
    "username": "member.user",
    "fullName": "Team Member",
    "role": "MEMBER"
  },
  "uploadedAt": "2025-11-12T11:00:00"
}
```

### Step 11: Get Project Milestones

**Request:**
```bash
GET http://localhost:8080/api/projects/project-123/milestones
Authorization: Bearer ANY_USER_TOKEN
```

### Step 12: Toggle Milestone Completion

**Request:**
```bash
PATCH http://localhost:8080/api/milestones/milestone-456/toggle-completion
Authorization: Bearer MEMBER_USER_TOKEN
```

**Expected: isCompleted changes from false to true**

### Step 13: Update Project Status

**Request:**
```bash
PATCH http://localhost:8080/api/projects/project-123/status
Authorization: Bearer PI_USER_TOKEN
Content-Type: application/json

{
  "status": "COMPLETED"
}
```

### Step 14: Delete Document (PI Only)

**Request:**
```bash
DELETE http://localhost:8080/api/documents/doc-789
Authorization: Bearer PI_USER_TOKEN
```

**Expected Response: 204 NO CONTENT**

---

## 🧪 Test Scenario 2: Authorization Tests

### Test 1: MEMBER tries to create project (Should FAIL)

**Request:**
```bash
POST http://localhost:8080/api/projects
Authorization: Bearer MEMBER_USER_TOKEN
Content-Type: application/json

{
  "title": "Unauthorized Project",
  "status": "ACTIVE",
  "piId": "some-user-id"
}
```

**Expected Response: 403 FORBIDDEN**
```json
{
  "timestamp": "2025-11-12T12:00:00",
  "status": 403,
  "error": "Forbidden",
  "message": "Only ADMIN or PI can create projects",
  "path": "/api/projects"
}
```

### Test 2: VIEWER tries to create milestone (Should FAIL)

Create a VIEWER user and try to create a milestone.

**Expected Response: 403 FORBIDDEN**

### Test 3: Non-PI tries to delete project (Should FAIL)

**Request:**
```bash
DELETE http://localhost:8080/api/projects/project-123
Authorization: Bearer PI_USER_TOKEN
```

**Expected Response: 403 FORBIDDEN**

### Test 4: Update someone else's milestone (Should FAIL)

**Expected Response: 403 FORBIDDEN**
```json
{
  "error": "Forbidden",
  "message": "You don't have permission to update this milestone"
}
```

---

## 🔍 Test Scenario 3: Validation Tests

### Test 1: Signup without required fields

**Request:**
```bash
POST http://localhost:8080/api/auth/signup
Content-Type: application/json

{
  "username": "test"
}
```

**Expected Response: 400 BAD REQUEST**
```json
{
  "timestamp": "2025-11-12T12:00:00",
  "status": 400,
  "error": "Validation Failed",
  "errors": {
    "password": "Password is required",
    "fullName": "Full name is required"
  },
  "path": "/api/auth/signup"
}
```

### Test 2: Create project without title

**Expected Response: 400 BAD REQUEST**

### Test 3: Duplicate username

**Request:**
```bash
POST http://localhost:8080/api/auth/signup
Content-Type: application/json

{
  "username": "admin",
  "password": "test123",
  "fullName": "Test User"
}
```

**Expected Response: 500 or 400**
```json
{
  "error": "Username is already taken"
}
```

---

## 🛡️ Test Scenario 4: Security Tests

### Test 1: Access protected endpoint without token

**Request:**
```bash
GET http://localhost:8080/api/projects
```

**Expected Response: 401 UNAUTHORIZED**
```json
{
  "error": "Unauthorized",
  "message": "Full authentication is required to access this resource"
}
```

### Test 2: Use invalid token

**Request:**
```bash
GET http://localhost:8080/api/projects
Authorization: Bearer invalid_token_here
```

**Expected Response: 401 UNAUTHORIZED**

### Test 3: Use expired token

Wait 24 hours or modify JWT expiration for testing.

**Expected Response: 401 UNAUTHORIZED**

### Test 4: Wrong password

**Request:**
```bash
POST http://localhost:8080/api/auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "wrongpassword"
}
```

**Expected Response: 401 UNAUTHORIZED**

---

## 📋 Test Scenario 5: CRUD Operations

### Projects CRUD
✅ Create - POST /api/projects
✅ Read All - GET /api/projects
✅ Read One - GET /api/projects/{id}
✅ Update - PUT /api/projects/{id}
✅ Partial Update - PATCH /api/projects/{id}/status
✅ Delete - DELETE /api/projects/{id}

### Milestones CRUD
✅ Create - POST /api/projects/{projectId}/milestones
✅ Read All - GET /api/projects/{projectId}/milestones
✅ Read One - GET /api/milestones/{id}
✅ Update - PUT /api/milestones/{id}
✅ Toggle - PATCH /api/milestones/{id}/toggle-completion
✅ Delete - DELETE /api/milestones/{id}

### Documents CRUD
✅ Create - POST /api/projects/{projectId}/documents
✅ Read All - GET /api/projects/{projectId}/documents
✅ Read One - GET /api/documents/{id}
✅ Delete - DELETE /api/documents/{id}

### Users CRUD
✅ Create - POST /api/auth/signup
✅ Read All - GET /api/users (ADMIN)
✅ Read One - GET /api/users/{id}
✅ Read Current - GET /api/users/me
✅ Delete - DELETE /api/users/{id} (ADMIN)

---

## 🎯 Expected Behavior Summary

### HTTP Status Codes

| Code | Meaning | When Used |
|------|---------|-----------|
| 200 | OK | Successful GET, PUT, PATCH |
| 201 | Created | Successful POST (resource created) |
| 204 | No Content | Successful DELETE |
| 400 | Bad Request | Validation errors |
| 401 | Unauthorized | Missing/invalid token |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource doesn't exist |
| 500 | Server Error | Unexpected server errors |

### Authorization Matrix Verification

| Endpoint | ADMIN | PI | MEMBER | VIEWER |
|----------|-------|----|---------| -------|
| POST /projects | ✅ | ✅ | ❌ | ❌ |
| DELETE /projects | ✅ | ❌ | ❌ | ❌ |
| POST /milestones | ✅ | ✅ | ✅ | ❌ |
| POST /documents | ✅ | ✅ | ✅ | ❌ |
| GET /users | ✅ | ❌ | ❌ | ❌ |

---

## 🔧 Using Postman Collection

1. Import `postman-collection.json`
2. In Collections, find "Research Tracker API"
3. Run "Signup" to create a user
4. Run "Login" and copy the token
5. Set `jwt_token` variable in collection with the token
6. All other requests will automatically use this token!

---

## ✅ Testing Checklist

### Authentication
- [ ] Can signup with ADMIN role
- [ ] Can signup with PI role
- [ ] Can signup with MEMBER role
- [ ] Can signup with VIEWER role
- [ ] Cannot signup with duplicate username
- [ ] Can login with correct credentials
- [ ] Cannot login with wrong password
- [ ] Receive JWT token on successful login
- [ ] Token contains user information

### Authorization
- [ ] ADMIN can access all endpoints
- [ ] PI can create projects
- [ ] PI can manage own projects
- [ ] PI cannot delete projects
- [ ] MEMBER can create milestones
- [ ] MEMBER can upload documents
- [ ] MEMBER cannot create projects
- [ ] VIEWER can only read data
- [ ] Unauthorized access returns 403

### CRUD Operations
- [ ] Can create projects
- [ ] Can retrieve all projects
- [ ] Can retrieve single project
- [ ] Can update project
- [ ] Can change project status
- [ ] Can delete project (ADMIN)
- [ ] Can create milestones
- [ ] Can toggle milestone completion
- [ ] Can upload documents
- [ ] Can delete documents

### Validation
- [ ] Required fields are enforced
- [ ] Invalid dates are rejected
- [ ] Empty strings are rejected
- [ ] Proper error messages returned

### Security
- [ ] Cannot access without token
- [ ] Cannot use invalid token
- [ ] Passwords are hashed (not visible)
- [ ] Token expires after 24 hours

---

## 🐛 Common Test Issues

### Issue: 401 Unauthorized
**Solution**: Ensure Authorization header is set: `Bearer YOUR_TOKEN`

### Issue: 403 Forbidden
**Solution**: Check if user role has permission for this action

### Issue: 404 Not Found
**Solution**: Verify the resource ID exists in database

### Issue: 400 Bad Request
**Solution**: Check request body for validation errors

---

## 📊 Performance Tests (Optional)

### Test 1: Create 100 projects
Measure time and database performance

### Test 2: Bulk milestone creation
Create multiple milestones for one project

### Test 3: Concurrent requests
Test with multiple users simultaneously

---

**Testing Status: ✅ ALL TESTS SHOULD PASS**

**Next**: Run these tests and verify your system works perfectly! 🚀
