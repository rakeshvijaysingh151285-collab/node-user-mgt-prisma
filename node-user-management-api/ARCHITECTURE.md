# Architecture Documentation

## System Overview

The Node User Management API is built using a layered architecture pattern with clear separation of concerns.

```
┌─────────────────────────────────────────────────────────┐
│                    Client Layer                          │
│              (Web Browser, Mobile App)                   │
└──────────────────────┬──────────────────────────────────┘
                       │ HTTP/REST
┌──────────────────────▼──────────────────────────────────┐
│                  Express Server                          │
│         (Port 3000, Routes & Middleware)                 │
└──────────────────────┬──────────────────────────────────┘
                       │
        ┌──────────────┼──────────────┐
        │              │              │
┌───────▼─────┐ ┌──────▼──────┐ ┌────▼──────────┐
│  Controllers │ │  Middleware │ │  Event        │
│  (HTTP Req)  │ │  (Auth,     │ │  Emitters     │
│              │ │   Validation)│ │  (Listeners)  │
└───────┬──────┘ └──────┬──────┘ └────┬──────────┘
        │               │             │
        └───────────────┼─────────────┘
                        │
┌───────────────────────▼──────────────────────────────────┐
│                  Service Layer                           │
│     (AuthService, UserService - Business Logic)          │
└───────────────────────┬──────────────────────────────────┘
                        │
        ┌───────────────┼───────────────┐
        │               │               │
┌───────▼──────┐ ┌──────▼──────┐ ┌─────▼──────────┐
│  Utilities   │ │  Validators │ │  Config        │
│  (JWT, Pass, │ │  (Joi       │ │  (Environment) │
│   File, Resp)│ │  Schemas)   │ │                │
└───────┬──────┘ └──────┬──────┘ └─────┬──────────┘
        │               │              │
        └───────────────┼──────────────┘
                        │
┌───────────────────────▼──────────────────────────────────┐
│              Prisma ORM Layer                            │
│        (Database Abstraction, Query Builder)             │
└───────────────────────┬──────────────────────────────────┘
                        │
┌───────────────────────▼──────────────────────────────────┐
│                MySQL Database                            │
│        (Users, UserProfile, UserImage, etc.)             │
└─────────────────────────────────────────────────────────┘
```

## Architectural Layers

### 1. Presentation Layer (Controllers)

**Responsibility**: Handle HTTP requests and responses

**Components**:
- `authController.ts` - Authentication endpoints
- `userController.ts` - User management endpoints

**Characteristics**:
- Receives HTTP requests
- Calls appropriate services
- Returns formatted API responses
- Input validation delegation

```typescript
// Example: Controller
async register(req: Request, res: Response) {
  try {
    const result = await authService.register(req.body);
    res.status(201).json(successResponse(result));
  } catch (error) {
    res.status(400).json(errorResponse(error.message));
  }
}
```

### 2. Business Logic Layer (Services)

**Responsibility**: Implement business rules and core functionality

**Components**:
- `authService.ts` - Authentication logic
- `userService.ts` - User management logic

**Characteristics**:
- Core business logic
- Database operations via Prisma
- Event emission
- No HTTP knowledge

```typescript
// Example: Service
async register(data: RegisterRequest): Promise<AuthResponse> {
  const existingUser = await prisma.user.findUnique({
    where: { email: data.email }
  });
  if (existingUser) throw new Error('User exists');
  
  const hashedPassword = await hashPassword(data.password);
  const user = await prisma.user.create({...});
  
  eventService.emitUserRegistered({...});
  
  return { token, refreshToken, user };
}
```

### 3. Data Access Layer (Prisma ORM)

**Responsibility**: Abstract database operations

**Components**:
- Prisma Client
- Database schema models

**Characteristics**:
- Type-safe queries
- Automatic migrations
- Relationship management
- Query optimization

```typescript
// Example: Prisma Query
const user = await prisma.user.findUnique({
  where: { email: data.email },
  include: {
    userProfile: true,
    userImages: true
  }
});
```

### 4. Cross-Cutting Concerns

#### Middleware Layer
- **Authentication**: JWT verification
- **Validation**: Request validation
- **Error Handling**: Global error handler

#### Utilities Layer
- **JWT**: Token generation and verification
- **Password**: Hashing and comparison
- **File Handler**: Upload, crop, thumbnail
- **Response**: Standard response formatting

#### Events Layer
- **Event Emitter**: Custom event system
- **Event Listeners**: Handler setup
- **Event Types**: User, image events

## Data Flow Architecture

### Authentication Flow

```
User Input (Email/Password)
        ↓
POST /api/auth/login
        ↓
[authRoutes] validates with loginSchema
        ↓
[authController.login] extracts data
        ↓
[authService.login]
  ├─→ Query user from DB (Prisma)
  ├─→ Compare password (bcryptjs)
  ├─→ Generate tokens (JWT)
  ├─→ Store refresh token (DB)
  └─→ Emit login event
        ↓
[authController] formats response
        ↓
HTTP 200 + JWT Token
```

### Image Upload & Crop Flow

```
FormData with Image File
        ↓
POST /api/users/images/upload
        ↓
[Multer Middleware]
  ├─→ Validate file type
  ├─→ Check file size
  └─→ Save to disk
        ↓
[userController.uploadImage]
        ↓
[userService.addUserImage]
  ├─→ Create DB record (Prisma)
  └─→ Emit image:uploaded event
        ↓
Return: { imageId, filename, thumbnail }
        ↓
         ↓
POST /api/users/images/crop
        ↓
[userController.cropImage]
        ↓
[cropImage utility] (Sharp)
  ├─→ Extract crop region
  ├─→ Resize image
  └─→ Save cropped version
        ↓
[createThumbnail utility]
  └─→ Generate thumbnail
        ↓
[userService.updateUserAvatar]
  └─→ Update DB record
        ↓
Return: User object with new avatar
```

## Component Interactions

### Request Processing Pipeline

```
HTTP Request
    ↓
Express Middleware
  ├─→ CORS handling
  ├─→ JSON parsing
  └─→ Static file serving
    ↓
Route Matching
  └─→ Find matching route handler
    ↓
Authentication Middleware (if protected route)
  ├─→ Extract JWT token
  ├─→ Verify token
  └─→ Attach user info to request
    ↓
Validation Middleware (if applicable)
  ├─→ Validate request body
  ├─→ Return errors if invalid
    ↓
Controller Handler
  ├─→ Extract data from request
  ├─→ Call service method
  └─→ Handle response/error
    ↓
Service Layer
  ├─→ Execute business logic
  ├─→ Query/modify database
  ├─→ Emit events
  └─→ Return result
    ↓
Error Handling
  ├─→ Validation errors → 400
  ├─→ Auth errors → 401
  ├─→ Not found → 404
  └─→ Server errors → 500
    ↓
Response Formatting
  └─→ Standard API response format
    ↓
HTTP Response
```

## Event System Architecture

```
Event Emitters (Services)
        │
        ├─→ User Registration
        │   └─→ emit('user:registered')
        │
        ├─→ User Login
        │   └─→ emit('user:login')
        │
        ├─→ User Logout
        │   └─→ emit('user:logout')
        │
        ├─→ Image Upload
        │   └─→ emit('image:uploaded')
        │
        └─→ User Deletion
            └─→ emit('user:deleted')
                    ↓
            Event Bus (EventEmitter)
                    ↓
        Event Listeners (src/index.ts)
        │
        ├─→ onUserRegistered → Send welcome email, log audit
        ├─→ onUserLogin → Log audit, update activity
        ├─→ onUserLogout → Log audit
        ├─→ onImageUploaded → Log audit, cache busting
        └─→ onUserDeleted → Log audit, cleanup files
```

## Authentication Architecture

```
┌─────────────────────────────────────┐
│     User Credentials                 │
│  (email + password)                  │
└────────────┬────────────────────────┘
             │
             ▼
    ┌────────────────────┐
    │ Validate Input     │
    │ (Joi Schema)       │
    └────────┬───────────┘
             │
             ▼
    ┌────────────────────┐
    │ Query Database     │
    │ (Find User)        │
    └────────┬───────────┘
             │
             ▼
    ┌────────────────────┐
    │ Compare Password   │
    │ (bcryptjs)         │
    └────────┬───────────┘
             │
             ├─→ Match ──┐
             │           │
             │ No Match  ▼
             │    ┌──────────────┐
             │    │ Error 401    │
             │    │ Response     │
             │    └──────────────┘
             │
             ├─→ Match ──┐
                        │
                        ▼
            ┌─────────────────────────┐
            │ Generate Access Token   │
            │ (JWT, 7 days)           │
            └────────┬────────────────┘
                     │
                     ▼
            ┌─────────────────────────┐
            │ Generate Refresh Token  │
            │ (JWT, 30 days)          │
            └────────┬────────────────┘
                     │
                     ▼
            ┌─────────────────────────┐
            │ Store Refresh Token     │
            │ (Database)              │
            └────────┬────────────────┘
                     │
                     ▼
            ┌─────────────────────────┐
            │ Return Success Response │
            │ with both tokens        │
            └─────────────────────────┘
```

## Database Schema Architecture

```
User (Central Entity)
├── id (PK)
├── email (UNIQUE)
├── password (hashed)
├── firstName
├── lastName
├── phone
├── avatar (filename)
├── status (active/inactive/suspended)
├── lastLogin
├── createdAt
└── updatedAt
    │
    ├─→ 1:1 → UserProfile
    │         ├── bio
    │         ├── gender
    │         ├── address
    │         ├── city
    │         ├── country
    │         └── zipCode
    │
    ├─→ 1:N → UserImage
    │         ├── filename
    │         ├── originalName
    │         ├── mimetype
    │         ├── size
    │         └── uploadedAt
    │
    ├─→ 1:N → RefreshToken
    │         ├── token (UNIQUE)
    │         ├── expiresAt
    │         ├── revokedAt
    │         └── createdAt
    │
    └─→ 1:N → AuditLog
              ├── action
              ├── resource
              ├── details
              ├── ipAddress
              ├── userAgent
              └── createdAt
```

## Scalability Considerations

### Horizontal Scaling
- **Stateless Design**: No session state in server
- **JWT Tokens**: Can be verified without database
- **Database Connection Pool**: Prisma handles connections
- **Load Balancing**: Multiple instances can share database

### Vertical Scaling
- **Lazy Loading**: Prisma selects only needed fields
- **Database Indexing**: Optimize query performance
- **Caching**: Can add Redis for token/session cache
- **Query Optimization**: Select specific fields when possible

### Performance Optimization
- **Image Optimization**: Sharp compresses and resizes
- **Pagination**: Limit result sets
- **Database Indexes**: Email, status, createdAt indexed
- **Middleware Ordering**: Auth before validation

## Security Architecture

```
┌────────────────────────────────────┐
│    Input Validation Layer          │
│  ├─→ Joi Schema Validation         │
│  ├─→ File Type Validation          │
│  └─→ File Size Validation          │
└────────┬───────────────────────────┘
         │
┌────────▼───────────────────────────┐
│   Authentication Layer             │
│  ├─→ JWT Token Verification        │
│  ├─→ Token Expiration Check        │
│  └─→ User Context Binding          │
└────────┬───────────────────────────┘
         │
┌────────▼───────────────────────────┐
│   Authorization Layer              │
│  ├─→ User ID Matching              │
│  ├─→ Resource Ownership Check      │
│  └─→ Role-based Access (future)    │
└────────┬───────────────────────────┘
         │
┌────────▼───────────────────────────┐
│   Data Protection Layer            │
│  ├─→ Password Hashing (bcryptjs)   │
│  ├─→ ORM Query Protection (Prisma) │
│  └─→ Sensitive Data Exclusion      │
└────────┬───────────────────────────┘
         │
┌────────▼───────────────────────────┐
│   Response Layer                   │
│  ├─→ Error Message Sanitization    │
│  ├─→ Sensitive Data Filtering      │
│  └─→ Standard Format Enforcement   │
└────────────────────────────────────┘
```

## Error Handling Architecture

```
Error Occurs
    ↓
    ├─→ Validation Error (400)
    │   ├─→ Field-level errors
    │   └─→ Return error list
    │
    ├─→ Authentication Error (401)
    │   ├─→ No token
    │   ├─→ Invalid token
    │   └─→ Expired token
    │
    ├─→ Authorization Error (403)
    │   ├─→ Insufficient permissions
    │   └─→ Resource not accessible
    │
    ├─→ Not Found Error (404)
    │   ├─→ User not found
    │   ├─→ Image not found
    │   └─→ Resource not found
    │
    ├─→ Conflict Error (409)
    │   └─→ Email already exists
    │
    └─→ Server Error (500)
        ├─→ Database error
        ├─→ File system error
        └─→ Unexpected error
            ↓
        Error Handler Middleware
            ↓
        Format Error Response
            ↓
        Log Error (console)
            ↓
        Send Error Response
```

## Deployment Architecture

### Docker Support (Future)
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Kubernetes Support (Future)
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: user-api
spec:
  replicas: 3
  template:
    spec:
      containers:
      - name: user-api
        image: user-api:1.0.0
        ports:
        - containerPort: 3000
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: db-secret
              key: url
```

---

## Design Patterns Used

1. **MVC Pattern**: Models (Prisma), Views (API responses), Controllers (request handlers)
2. **Service Locator Pattern**: Services encapsulate business logic
3. **Middleware Pattern**: Request processing pipeline
4. **Factory Pattern**: Response creation (successResponse, errorResponse)
5. **Observer Pattern**: Event system with listeners
6. **Singleton Pattern**: EventService, PrismaClient

---

For implementation details, see the [README.md](./README.md) and [API_DOCUMENTATION.md](./API_DOCUMENTATION.md).
