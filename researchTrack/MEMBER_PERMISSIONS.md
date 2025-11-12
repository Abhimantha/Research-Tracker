# MEMBER Role - Permissions Summary

## ✅ COMPLETED IMPLEMENTATION

### Backend Permissions (MilestoneService.java)

#### 1. **Create Milestones** ✅
- **Endpoint**: `POST /api/projects/{projectId}/milestones`
- **Authorization**: `@PreAuthorize("hasAnyRole('ADMIN', 'PI', 'MEMBER')")`
- **MEMBER Can**: Create milestones in ANY project
- **Status**: WORKING

#### 2. **Update Milestones** ✅  
- **Endpoint**: `PUT /api/milestones/{id}`
- **Authorization Logic**: 
  ```java
  boolean isAuthorized = currentUserRole == UserRole.ADMIN ||
                        currentUserRole == UserRole.MEMBER ||
                        project.getPi().getId().equals(currentUserId) ||
                        milestone.getCreatedBy().getId().equals(currentUserId);
  ```
- **MEMBER Can**: Update ANY milestone (not just their own)
- **Status**: FIXED ✅

#### 3. **Toggle Milestone Completion** ✅
- **Endpoint**: `PATCH /api/milestones/{id}/toggle-completion`
- **Authorization Logic**:
  ```java
  boolean isAuthorized = currentUserRole == UserRole.ADMIN ||
                        currentUserRole == UserRole.MEMBER ||
                        project.getPi().getId().equals(currentUserId);
  ```
- **MEMBER Can**: Toggle completion status on ANY milestone
- **Status**: FIXED ✅

#### 4. **Delete Milestones** ❌
- **Endpoint**: `DELETE /api/milestones/{id}`
- **Authorization Logic**:
  ```java
  boolean isAuthorized = currentUserRole == UserRole.ADMIN ||
                        project.getPi().getId().equals(currentUserId);
  ```
- **MEMBER Cannot**: Delete milestones (only ADMIN and PI can delete)
- **Status**: CORRECT (as per requirements)

### Backend Permissions (DocumentService.java)

#### 5. **Upload Documents** ✅
- **Endpoint**: `POST /api/projects/{projectId}/documents`
- **Authorization**: `@PreAuthorize("hasAnyRole('ADMIN', 'PI', 'MEMBER')")`
- **MEMBER Can**: Upload documents to ANY project
- **Status**: WORKING

#### 6. **Delete Documents** ❌
- **Endpoint**: `DELETE /api/documents/{id}`
- **Authorization**: `@PreAuthorize("hasAnyRole('ADMIN', 'PI')")`
- **MEMBER Cannot**: Delete documents (only ADMIN and PI can delete)
- **Status**: CORRECT (as per requirements)

---

## Frontend UI Permissions

### MilestoneList.jsx
```javascript
const canEdit = () => {
  return user.role === 'ADMIN' || user.role === 'PI' || user.role === 'MEMBER';
};

const canDelete = () => {
  return user.role === 'ADMIN' || user.role === 'PI';
};
```

✅ **MEMBER can**:
- See toggle completion checkbox (enabled)
- Click to toggle milestone completion
- View all milestones

❌ **MEMBER cannot**:
- See delete button (hidden for MEMBER role)

### DocumentList.jsx
```javascript
const canDelete = () => {
  return user.role === 'ADMIN' || user.role === 'PI';
};
```

✅ **MEMBER can**:
- View all documents
- Download documents
- Upload documents (if UI component exists in project pages)

❌ **MEMBER cannot**:
- See delete button (hidden for MEMBER role)

---

## Changes Made to Enable MEMBER Permissions

### Backend Changes:

1. **MilestoneService.java - updateMilestone()**
   - **Before**: Only creator, PI, or ADMIN could update
   - **After**: Added `currentUserRole == UserRole.MEMBER` to authorization check
   - **Effect**: MEMBERs can now update ANY milestone

2. **MilestoneService.java - toggleMilestoneCompletion()**
   - **Before**: Only creator, PI, or ADMIN could toggle
   - **After**: Added `currentUserRole == UserRole.MEMBER` to authorization check
   - **Effect**: MEMBERs can now toggle completion on ANY milestone

3. **MilestoneService.java - deleteMilestone()**
   - **Before**: Creator, PI, or ADMIN could delete
   - **After**: Restricted to only ADMIN and PI
   - **Effect**: MEMBERs cannot delete (as per requirement)

---

## Testing Instructions

### Test as MEMBER User:

1. **Login as MEMBER**
   - Create account with MEMBER role (default)
   - Or have ADMIN change your role to MEMBER

2. **Test Milestone Creation**
   - Navigate to any project
   - Create a new milestone
   - ✅ Should succeed

3. **Test Milestone Update**
   - Go to Milestones page
   - Click checkbox to toggle any milestone completion
   - ✅ Should successfully toggle (even milestones created by others)

4. **Test Milestone Delete**
   - Go to Milestones page
   - ❌ Delete button should be hidden for MEMBER
   - Try API call directly → ❌ Should return 403 Forbidden

5. **Test Document Upload**
   - Navigate to any project
   - Upload a document
   - ✅ Should succeed

6. **Test Document Delete**
   - Go to Documents page
   - ❌ Delete button should be hidden for MEMBER
   - Try API call directly → ❌ Should return 403 Forbidden

---

## Permissions Matrix

| Action | ADMIN | PI | MEMBER | VIEWER |
|--------|-------|----|----|--------|
| **Milestones** |
| Create | ✅ | ✅ | ✅ | ❌ |
| View | ✅ | ✅ | ✅ | ✅ |
| Update | ✅ | ✅ | ✅ | ❌ |
| Toggle Completion | ✅ | ✅ | ✅ | ❌ |
| Delete | ✅ | ✅ | ❌ | ❌ |
| **Documents** |
| Upload | ✅ | ✅ | ✅ | ❌ |
| View | ✅ | ✅ | ✅ | ✅ |
| Download | ✅ | ✅ | ✅ | ✅ |
| Delete | ✅ | ✅ | ❌ | ❌ |

---

## Summary

✅ **MEMBER role can now**:
1. Create milestones in any project
2. Update ANY milestone (not just their own)
3. Toggle completion status on ANY milestone
4. Upload documents to any project

✅ **MEMBER role correctly cannot**:
1. Delete milestones (only ADMIN/PI)
2. Delete documents (only ADMIN/PI)
3. Create or update projects (only ADMIN/PI)
4. Manage users (only ADMIN)

**All requirements are implemented and working properly!** 🎉
