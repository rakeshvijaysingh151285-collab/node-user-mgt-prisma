# API Documentation

## Base URL
```
http://localhost:3000/api
```

## Authentication
All protected endpoints require the `Authorization` header with a Bearer token:
```
Authorization: Bearer <your_jwt_token>
```

---

## 🔐 Authentication Endpoints

### 1. Register User
**Endpoint**: `POST /auth/register`

**Description**: Create a new user account with optional avatar image

**Headers**:
```
Content-Type: multipart/form-data
```

**Body Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| email | string | Yes | User email address (must be unique) |
| password | string | Yes | Password (min 8 chars, must contain uppercase, lowercase, numbers) |
| confirmPassword | string | Yes | Must match password |
| firstName | string | Yes | User's first name |
| lastName | string | Yes | User's last name |
| phone | string | No | Phone number in E.164 format |
| avatar | file | No | Profile image (JPEG, PNG, WebP, max 5MB) |

**Success Response** (201):
```json
{
  "success": true,
  "statusCode": 201,
  "message": "User registered successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "clxxxxx",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe"
    }
  }
}
```

**Error Response** (400/409):
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Validation error",
  "data": {
    "errors": [
      {
        "field": "password",
        "message": "Password must contain uppercase, lowercase, and numbers"
      }
    ]
  }
}
```

---

### 2. Login User
**Endpoint**: `POST /auth/login`

**Description**: Authenticate user and receive JWT tokens

**Headers**:
```
Content-Type: application/json
```

**Body**:
```json
{
  "email": "user@example.com",
  "password": "Password123"
}
```

**Success Response** (200):
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "clxxxxx",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe"
    }
  }
}
```

**Error Response** (401):
```json
{
  "success": false,
  "statusCode": 401,
  "message": "Invalid email or password",
  "data": null
}
```

---

### 3. Logout User
**Endpoint**: `POST /auth/logout`

**Description**: Logout user and revoke refresh tokens

**Headers**:
```
Authorization: Bearer <token>
```

**Success Response** (200):
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Logout successful",
  "data": null
}
```

---

### 4. Refresh Token
**Endpoint**: `POST /auth/refresh-token`

**Description**: Get a new access token using refresh token

**Headers**:
```
Content-Type: application/json
```

**Body**:
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Success Response** (200):
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Token refreshed successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

## 👥 User Endpoints

### 1. Get Current User
**Endpoint**: `GET /users/me`

**Description**: Get the logged-in user's profile information

**Headers**:
```
Authorization: Bearer <token>
```

**Success Response** (200):
```json
{
  "success": true,
  "statusCode": 200,
  "message": "User retrieved successfully",
  "data": {
    "id": "clxxxxx",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "phone": "+1234567890",
    "avatar": "1234567890-abc123.jpg",
    "avatarThumbnail": "thumb-1234567890-abc123.jpg",
    "status": "active",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z",
    "userProfile": {
      "id": "profile-xxxxx",
      "userId": "clxxxxx",
      "bio": "Software developer",
      "gender": "male",
      "city": "New York",
      "country": "USA"
    },
    "userImages": [
      {
        "id": "image-xxxxx",
        "userId": "clxxxxx",
        "filename": "uploaded-image.jpg",
        "originalName": "profile.jpg",
        "size": 102400,
        "uploadedAt": "2024-01-15T10:30:00Z"
      }
    ]
  }
}
```

---

### 2. Get All Users
**Endpoint**: `GET /users`

**Description**: Get paginated list of all active users

**Headers**:
```
Authorization: Bearer <token>
```

**Query Parameters**:
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| page | number | 1 | Page number for pagination |
| limit | number | 10 | Results per page (max 100) |
| search | string | - | Search by name or email |
| sortBy | string | createdAt | Sort field (createdAt, firstName, lastName, email) |
| order | string | desc | Sort order (asc, desc) |

**Example**:
```
GET /users?page=1&limit=10&search=john&sortBy=firstName&order=asc
```

**Success Response** (200):
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Users retrieved successfully",
  "data": [
    {
      "id": "clxxxxx",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "phone": "+1234567890",
      "avatar": "1234567890-abc123.jpg",
      "status": "active",
      "createdAt": "2024-01-15T10:30:00Z",
      "userProfile": {...},
      "userImages": [...]
    }
  ]
}
```

---

### 3. Get User by ID
**Endpoint**: `GET /users/:id`

**Description**: Get specific user's profile

**Headers**:
```
Authorization: Bearer <token>
```

**URL Parameters**:
| Parameter | Type | Description |
|-----------|------|-------------|
| id | string | User ID |

**Success Response** (200):
```json
{
  "success": true,
  "statusCode": 200,
  "message": "User retrieved successfully",
  "data": {
    "id": "clxxxxx",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    ...
  }
}
```

**Error Response** (404):
```json
{
  "success": false,
  "statusCode": 404,
  "message": "User not found",
  "data": null
}
```

---

### 4. Update User
**Endpoint**: `PUT /users/:id`

**Description**: Update user profile information

**Headers**:
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Body Parameters** (all optional):
```json
{
  "firstName": "John",
  "lastName": "Updated",
  "phone": "+1234567890",
  "bio": "Updated bio",
  "gender": "male",
  "city": "New York",
  "country": "USA",
  "zipCode": "10001"
}
```

**Success Response** (200):
```json
{
  "success": true,
  "statusCode": 200,
  "message": "User updated successfully",
  "data": {
    "id": "clxxxxx",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Updated",
    ...
  }
}
```

---

### 5. Delete User
**Endpoint**: `DELETE /users/:id`

**Description**: Delete user account permanently

**Headers**:
```
Authorization: Bearer <token>
```

**Success Response** (200):
```json
{
  "success": true,
  "statusCode": 200,
  "message": "User deleted successfully",
  "data": null
}
```

---

## 🖼️ Image Endpoints

### 1. Upload Image
**Endpoint**: `POST /users/images/upload`

**Description**: Upload profile image for the user

**Headers**:
```
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

**Body Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| image | file | Yes | Image file (JPEG, PNG, WebP, max 5MB) |

**Success Response** (201):
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Image uploaded successfully",
  "data": {
    "id": "image-xxxxx",
    "userId": "clxxxxx",
    "filename": "1234567890-abc123.jpg",
    "originalName": "profile.jpg",
    "mimetype": "image/jpeg",
    "size": 102400,
    "uploadedAt": "2024-01-15T10:30:00Z",
    "thumbnail": "thumb-1234567890-abc123.jpg"
  }
}
```

---

### 2. Crop Image
**Endpoint**: `POST /users/images/crop`

**Description**: Crop uploaded image and set as avatar

**Headers**:
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Body**:
```json
{
  "imageId": "image-xxxxx",
  "top": 10,
  "left": 20,
  "width": 200,
  "height": 200
}
```

**Parameters**:
| Parameter | Type | Description |
|-----------|------|-------------|
| imageId | string | ID of image to crop |
| top | number | Pixel from top |
| left | number | Pixel from left |
| width | number | Crop width in pixels |
| height | number | Crop height in pixels |

**Success Response** (200):
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Image cropped successfully",
  "data": {
    "user": {...},
    "cropped": "cropped-1234567890-abc123.jpg",
    "thumbnail": "thumb-cropped-1234567890-abc123.jpg"
  }
}
```

---

### 3. Get User Images
**Endpoint**: `GET /users/images`

**Description**: Get all uploaded images for logged-in user

**Headers**:
```
Authorization: Bearer <token>
```

**Success Response** (200):
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Images retrieved successfully",
  "data": [
    {
      "id": "image-xxxxx",
      "userId": "clxxxxx",
      "filename": "1234567890-abc123.jpg",
      "originalName": "profile.jpg",
      "mimetype": "image/jpeg",
      "size": 102400,
      "uploadedAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

---

### 4. Delete Image
**Endpoint**: `DELETE /users/images/:imageId`

**Description**: Delete specific image

**Headers**:
```
Authorization: Bearer <token>
```

**URL Parameters**:
| Parameter | Type | Description |
|-----------|------|-------------|
| imageId | string | Image ID to delete |

**Success Response** (200):
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Image deleted successfully",
  "data": null
}
```

---

## Response Format

All API responses follow this structure:

```json
{
  "success": boolean,
  "statusCode": number,
  "message": string,
  "data": any | null
}
```

---

## Status Codes

| Code | Meaning | Description |
|------|---------|-------------|
| 200 | OK | Request succeeded |
| 201 | Created | Resource created successfully |
| 400 | Bad Request | Validation or input error |
| 401 | Unauthorized | Missing or invalid token |
| 404 | Not Found | Resource not found |
| 409 | Conflict | Resource already exists |
| 500 | Server Error | Internal server error |

---

## Error Handling

Validation errors include detailed field information:

```json
{
  "success": false,
  "statusCode": 400,
  "message": "Validation error",
  "data": {
    "errors": [
      {
        "field": "email",
        "message": "Please provide a valid email address"
      },
      {
        "field": "password",
        "message": "Password must be at least 8 characters"
      }
    ]
  }
}
```

---

## Rate Limiting

No rate limiting is currently implemented. Add package like `express-rate-limit` for production.

---

## Pagination

For list endpoints, responses include pagination info:

```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "pages": 5
  }
}
```

---

## File Access

Uploaded files are accessible at:
```
http://localhost:3000/uploads/{filename}
```

Example:
```
http://localhost:3000/uploads/1234567890-abc123.jpg
```

---

## Testing with cURL

### Register
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "Password123",
    "confirmPassword": "Password123",
    "firstName": "John",
    "lastName": "Doe",
    "phone": "+1234567890"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "Password123"
  }'
```

### Get Current User
```bash
curl -X GET http://localhost:3000/api/users/me \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Get All Users
```bash
curl -X GET "http://localhost:3000/api/users?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## Next Steps

1. Import `postman-collection.json` into Postman for easy testing
2. Set environment variables in Postman for `token` and `userId`
3. Start testing endpoints
4. Read through `QUICKSTART.md` for setup instructions

---

For more information, see the main [README.md](./README.md)
