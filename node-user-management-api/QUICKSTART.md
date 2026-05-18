# Quick Start Guide - JavaScript Edition

## 🚀 Getting Started in 5 Minutes

### Prerequisites
- Node.js 16+ installed ([Download](https://nodejs.org/))
- MySQL 8+ installed and running
- npm or yarn package manager

### Step 1: Navigate to Project Directory
```bash
cd node-user-management-api
```

### Step 2: Install Dependencies
```bash
npm install
```

**What it installs:**
- Express.js - Web framework
- Prisma - Database ORM
- JWT - Authentication
- Joi - Validation
- Sharp - Image processing
- bcryptjs - Password hashing

### Step 3: Create Database
```bash
# Using MySQL CLI
mysql -u root -p < database.sql

# Or manually:
# 1. Open MySQL Workbench or CLI
# 2. Create database: CREATE DATABASE user_management_api;
# 3. Run the database.sql file
```

### Step 4: Configure Environment
```bash
cp .env.example .env
```

**Edit `.env` with your settings:**
```env
# Database
DATABASE_URL=mysql://root:YOUR_PASSWORD@localhost:3306/user_management_api

# JWT (generate secure keys)
JWT_SECRET=your_very_secure_secret_key_32_chars_min
JWT_REFRESH_SECRET=your_very_secure_refresh_secret_32_chars_min

# Server
PORT=3000
NODE_ENV=development
```

### Step 5: Generate Prisma Client
```bash
npm run prisma:generate
```

### Step 6: Seed Database (Optional)
```bash
npm run prisma:seed
```

**Sample Users Created:**
- Email: john@example.com
- Password: Test@1234
- Email: jane@example.com
- Password: Test@1234

### Step 7: Start Development Server
```bash
npm run dev
```

**Server Running:**
```
🚀 Server running on http://localhost:3000
📚 Health Check: http://localhost:3000/health
🔗 API Base: http://localhost:3000/api
```

---

## ✅ Verification Checklist

### 1. Check Server Health
```bash
curl http://localhost:3000/health
```

Expected response:
```json
{
  "status": "OK",
  "timestamp": "2026-05-05T..."
}
```

### 2. Test Registration
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test@1234",
    "firstName": "Test",
    "lastName": "User"
  }'
```

### 3. Test Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test@1234"
  }'
```

### 4. Test Protected Endpoint
```bash
curl -X GET http://localhost:3000/api/users/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## 📊 Available Scripts

### `npm run dev`
Starts development server with direct Node.js execution
```bash
npm run dev
# Server runs on http://localhost:3000
```

### `npm run start`
Starts production server
```bash
npm run start
```

### `npm run prisma:generate`
Generates Prisma client after schema changes
```bash
npm run prisma:generate
```

### `npm run prisma:migrate`
Creates and runs database migrations
```bash
npm run prisma:migrate
```

### `npm run prisma:studio`
Opens Prisma Studio for visual database management
```bash
npm run prisma:studio
# Opens: http://localhost:5555
```

### `npm run prisma:seed`
Populates database with sample data
```bash
npm run prisma:seed
```

---

## 🔑 Key Files

| File | Purpose |
|------|---------|
| `src/index.js` | Express server entry point |
| `src/config/index.js` | Configuration management |
| `src/routes/` | API route definitions |
| `src/controllers/` | Request handlers |
| `src/services/` | Business logic |
| `src/middleware/` | Authentication & validation |
| `src/utils/` | Utility functions |
| `prisma/schema.prisma` | Database schema |
| `.env` | Environment variables |
| `database.sql` | MySQL schema |

---

## 📚 API Endpoints

### Authentication
```
POST   /api/auth/register       - Register new user
POST   /api/auth/login          - User login
POST   /api/auth/logout         - User logout
POST   /api/auth/refresh-token  - Refresh access token
```

### Users
```
GET    /api/users/me            - Get current user profile
GET    /api/users               - Get all users (paginated)
GET    /api/users/:id           - Get specific user
PUT    /api/users/:id           - Update user
DELETE /api/users/:id           - Delete user
```

### Images
```
POST   /api/users/images/upload - Upload image
POST   /api/users/images/crop   - Crop image
GET    /api/users/images        - Get user's images
DELETE /api/users/images/:id    - Delete image
```

---

## 🧪 Testing with Postman

### 1. Import Collection
- Open Postman
- Click: Collection → Import
- Select: `postman-collection.json`

### 2. Set Environment Variables
Create new environment with:
```
base_url = http://localhost:3000
token = (auto-populated after login)
refreshToken = (auto-populated after login)
userId = (auto-populated)
imageId = (auto-populated)
```

### 3. Run Requests
- Authentication → Register
- Authentication → Login
- Users → Get All
- Users → Get Me
- etc.

---

## ❌ Troubleshooting

### Issue: "Cannot connect to MySQL"
```
Solution:
1. Verify MySQL is running
2. Check DATABASE_URL in .env
3. Verify credentials and port
4. Check database exists: SHOW DATABASES;
```

### Issue: "Port 3000 already in use"
```bash
# Change port in .env
PORT=3001

# Or kill process using port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -i :3000
kill -9 <PID>
```

### Issue: "Prisma client not generated"
```bash
npm run prisma:generate
```

### Issue: "Module not found"
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: "EACCES: permission denied"
```bash
# Use sudo on macOS/Linux
sudo npm install

# Or change npm permissions
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
```

---

## 🚀 Next Steps

1. ✅ Read [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for detailed endpoint info
2. ✅ Check [ARCHITECTURE.md](./ARCHITECTURE.md) to understand the system design
3. ✅ Review [ENV_CONFIGURATION.md](./ENV_CONFIGURATION.md) for all configuration options
4. ✅ See [DEPLOYMENT.md](./DEPLOYMENT.md) for production setup
5. ✅ Check [JAVASCRIPT_MIGRATION.md](./JAVASCRIPT_MIGRATION.md) for migration details

---

## 📖 Documentation

- **[README.md](./README.md)** - Project overview
- **[API_DOCUMENTATION.md](./API_DOCUMENTATION.md)** - Complete API reference
- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - System design & diagrams
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Production deployment
- **[JAVASCRIPT_MIGRATION.md](./JAVASCRIPT_MIGRATION.md)** - TypeScript → JavaScript migration
- **[TROUBLESHOOTING.md](./TROUBLESHOOTING.md)** - Common issues & solutions
- **[IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md)** - Step-by-step implementation

---

## 💡 Tips

- Use `npm run dev` for development with instant feedback
- Keep your `.env` file secure (never commit to git)
- Use `npm run prisma:studio` for visual database management
- Check logs for debugging: Look for `console.log` or error messages
- Test with Postman before integrating with frontend

---

## 🎉 Success!

Your API is now running! Visit http://localhost:3000/health to confirm.

Happy coding! 🚀
```

Edit `.env` with your configuration:
```env
DATABASE_URL=mysql://root:password@localhost:3306/user_management_db
JWT_SECRET=your_secret_key_change_in_production
PORT=3000
```

### Step 5: Setup Prisma
```bash
npm run prisma:generate
npm run prisma:migrate
```

### Step 6: Start the server
```bash
npm run dev
```

The server will start at `http://localhost:3000`

### Step 7: Test with Postman
1. Import `postman-collection.json` in Postman
2. Set `base_url` variable to `http://localhost:3000`
3. Start testing the endpoints

## API Base URL
```
http://localhost:3000/api
```

## Available Scripts

```bash
npm run dev              # Start development server with hot reload
npm run build           # Build TypeScript to JavaScript
npm start               # Run production build
npm run prisma:generate # Generate Prisma client
npm run prisma:migrate  # Run database migrations
npm run prisma:studio   # Open Prisma Studio UI
npm run prisma:seed     # Seed sample data
```

## Key Features

✅ **User Authentication**
- Register with image upload
- JWT-based login/logout
- Token refresh mechanism
- Secure password hashing with bcryptjs

✅ **Image Management**
- Image upload with validation
- Image cropping functionality
- Automatic thumbnail generation
- Image optimization

✅ **User Management**
- Create, read, update, delete users
- Pagination support
- Search functionality
- User profile management

✅ **Event System**
- User registration events
- Login/logout tracking
- Image upload events
- User deletion events

✅ **Data Validation**
- Joi schema validation
- Request body validation
- File type validation
- Email validation

✅ **Security**
- JWT authentication
- Password hashing
- CORS enabled
- File upload limits
- SQL injection prevention via ORM

## Project Structure

```
node-user-management-api/
├── src/
│   ├── config/              # Configuration files
│   ├── controllers/         # Route handlers
│   ├── events/              # Event system
│   ├── middleware/          # Express middleware
│   ├── routes/              # API routes
│   ├── services/            # Business logic
│   ├── types/               # TypeScript types
│   ├── utils/               # Utility functions
│   ├── validators/          # Joi schemas
│   └── index.ts             # Entry point
├── prisma/
│   ├── schema.prisma        # Database schema
│   └── seed.ts              # Sample data
├── uploads/                 # Image storage
├── .env.example             # Example environment file
├── database.sql             # Database schema
├── postman-collection.json  # API collection
├── package.json             # Dependencies
├── tsconfig.json            # TypeScript config
├── README.md                # Project documentation
└── QUICKSTART.md            # This file
```

## Troubleshooting

### Database connection error
```
Error: connect ECONNREFUSED 127.0.0.1:3306

Solution: 
1. Ensure MySQL is running
2. Check DATABASE_URL in .env
3. Verify MySQL user credentials
```

### Port already in use
```
Error: listen EADDRINUSE :::3000

Solution:
1. Change PORT in .env
2. Or kill process using port 3000: lsof -ti:3000 | xargs kill -9
```

### File upload fails
```
Solution:
1. Ensure uploads/ directory has write permissions
2. Check MAX_FILE_SIZE in .env (default: 5MB)
3. Check file type in ALLOWED_FILE_TYPES
```

### Module not found errors
```
Solution:
1. Run: npm install
2. Run: npm run prisma:generate
3. Delete node_modules and reinstall
```

## Database Schema Overview

### User Table
- Stores user account information
- Email is unique
- Password is bcrypt hashed
- Tracks last login timestamp

### UserProfile Table
- Extended user information
- One-to-one relationship with User
- Optional fields for bio, address, etc.

### UserImage Table
- Tracks uploaded images
- Links to user via userId
- Stores original filename and metadata

### RefreshToken Table
- Manages JWT refresh tokens
- Tracks token expiration
- Supports token revocation

### AuditLog Table
- Audit trail of user actions
- Tracks login, registration, deletion
- Stores IP and user agent

## Authentication Flow

1. **Register**: POST `/api/auth/register` → Returns JWT token
2. **Login**: POST `/api/auth/login` → Returns JWT token + refresh token
3. **Use Token**: Include `Authorization: Bearer <token>` in headers
4. **Refresh**: POST `/api/auth/refresh-token` → Returns new JWT token
5. **Logout**: POST `/api/auth/logout` → Revokes refresh tokens

## File Upload

**Supported formats**: JPEG, PNG, WebP
**Max file size**: 5MB (configurable)
**Storage location**: `./uploads`
**Returned filename**: Can be used to access via `/uploads/{filename}`

## Events Emitted

```javascript
// User Events
'user:registered' → { userId, email, timestamp }
'user:login'      → { userId, email, timestamp, ipAddress }
'user:logout'     → { userId, timestamp }
'user:deleted'    → { userId, email, timestamp }

// Image Events
'image:uploaded'  → { userId, imageId, filename, timestamp }
```

## Example: Listen to Events

```typescript
import { eventService } from './src/events';

eventService.onUserRegistered((event) => {
  console.log('User registered:', event.email);
  // Send welcome email, etc.
});

eventService.onImageUploaded((event) => {
  console.log('Image uploaded:', event.filename);
  // Process image, send notification, etc.
});
```

## Adding Custom Event Listeners

Edit `src/events/index.ts` and add your listeners in `src/index.ts`:

```typescript
eventService.onUserRegistered((event) => {
  // Your custom logic here
  console.log('Custom event handler:', event);
});
```

## Deploying to Production

1. Set `NODE_ENV=production` in .env
2. Build: `npm run build`
3. Update JWT_SECRET with strong random value
4. Ensure MySQL is running on production server
5. Run: `npm start`
6. Use a process manager like PM2:
   ```bash
   npm install -g pm2
   pm2 start dist/index.js --name "user-api"
   ```

## Support & Documentation

- See [README.md](./README.md) for full documentation
- Check [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for endpoint details
- Review code comments in `src/` directory

Happy coding! 🎉
