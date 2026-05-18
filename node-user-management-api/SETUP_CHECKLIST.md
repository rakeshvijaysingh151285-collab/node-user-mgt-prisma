# Setup Checklist

Complete this checklist to get the API running.

## Pre-Installation

- [ ] Node.js 16+ installed
- [ ] npm or yarn installed
- [ ] MySQL 8+ installed and running
- [ ] Git installed
- [ ] Postman installed (for API testing)
- [ ] Text editor/IDE ready (VS Code recommended)

## Project Setup

### 1. Clone/Navigate to Project
```bash
cd node-user-management-api
```
- [ ] Project directory exists
- [ ] Can navigate to folder
- [ ] Run `npm -v` to verify npm works

### 2. Install Dependencies
```bash
npm install
```
- [ ] Dependencies install without errors
- [ ] node_modules/ folder created
- [ ] package-lock.json generated
- [ ] Installation took < 5 minutes

### 3. Environment Configuration
```bash
cp .env.example .env
```
- [ ] .env file created
- [ ] All required variables set:
  - [ ] PORT (default: 3000)
  - [ ] NODE_ENV (development/production)
  - [ ] DATABASE_URL (MySQL connection)
  - [ ] JWT_SECRET (random string)
  - [ ] JWT_EXPIRE (7d)
  - [ ] UPLOAD_DIR (./uploads)
  - [ ] MAX_FILE_SIZE (5MB default)

### 4. Database Setup

#### Create Database
```bash
mysql -u root -p < database.sql
```
OR
```sql
mysql -u root -p
CREATE DATABASE user_management_db;
EXIT;
```
- [ ] Database created
- [ ] All tables created
- [ ] Sample data inserted (optional)

#### Verify Connection
```bash
npm run prisma:generate
```
- [ ] No connection errors
- [ ] Prisma client generated
- [ ] Can see prisma/client in node_modules

### 5. Database Migrations
```bash
npm run prisma:migrate
```
- [ ] Migrations run successfully
- [ ] No schema conflicts
- [ ] Tables visible in MySQL

### 6. Test Server Startup
```bash
npm run dev
```
- [ ] Server starts without errors
- [ ] See "🚀 Server running on http://localhost:3000"
- [ ] See "📝 Environment: development"
- [ ] See "📁 Upload directory: ./uploads"

### 7. Test API Connection
```bash
# In another terminal
curl http://localhost:3000/health
```
- [ ] Response: `{"status":"OK","timestamp":"..."}`
- [ ] Status 200 received

## API Testing

### 1. Postman Setup
- [ ] Download Postman
- [ ] Open Postman
- [ ] Import `postman-collection.json`
- [ ] Select collection "User Management API"

### 2. Configure Environment
- [ ] Create new Environment in Postman
- [ ] Set Variables:
  - [ ] base_url: http://localhost:3000
  - [ ] token: (leave empty, will auto-populate)
  - [ ] refreshToken: (leave empty)
  - [ ] userId: (leave empty)

### 3. Test Authentication
- [ ] POST /api/auth/register
  - [ ] Response 201 Created
  - [ ] Token saved to environment
- [ ] POST /api/auth/login
  - [ ] Response 200 OK
  - [ ] New token received
- [ ] GET /api/users/me
  - [ ] Response 200 OK
  - [ ] User profile displayed

### 4. Test User Endpoints
- [ ] GET /api/users (list all)
- [ ] GET /api/users/:id (get specific)
- [ ] PUT /api/users/:id (update)
- [ ] DELETE /api/users/:id (delete account)

### 5. Test Image Endpoints
- [ ] POST /api/users/images/upload
  - [ ] Select image file
  - [ ] Response 201 Created
  - [ ] Filename returned
- [ ] POST /api/users/images/crop
  - [ ] Provide crop coordinates
  - [ ] Response 200 OK
  - [ ] Cropped image created
- [ ] GET /api/users/images
  - [ ] Response 200 OK
  - [ ] Images listed

### 6. Test Logout
- [ ] POST /api/auth/logout
  - [ ] Response 200 OK
- [ ] Try using old token
  - [ ] Should get 401 Unauthorized

## File Structure Verification

Verify all key files exist:

### Source Code
- [ ] src/index.ts (entry point)
- [ ] src/config/index.ts (configuration)
- [ ] src/controllers/authController.ts
- [ ] src/controllers/userController.ts
- [ ] src/services/authService.ts
- [ ] src/services/userService.ts
- [ ] src/routes/authRoutes.ts
- [ ] src/routes/userRoutes.ts
- [ ] src/middleware/auth.ts
- [ ] src/middleware/validation.ts
- [ ] src/utils/jwt.ts
- [ ] src/utils/password.ts
- [ ] src/utils/fileHandler.ts
- [ ] src/utils/response.ts
- [ ] src/validators/index.ts
- [ ] src/events/index.ts

### Database
- [ ] prisma/schema.prisma
- [ ] prisma/seed.ts
- [ ] database.sql

### Configuration
- [ ] .env (created from .env.example)
- [ ] .gitignore
- [ ] tsconfig.json
- [ ] package.json

### Documentation
- [ ] README.md
- [ ] QUICKSTART.md
- [ ] API_DOCUMENTATION.md
- [ ] ENV_CONFIGURATION.md
- [ ] ARCHITECTURE.md
- [ ] FILE_STRUCTURE.md
- [ ] DEPLOYMENT.md
- [ ] TESTING.md
- [ ] TROUBLESHOOTING.md

### Postman
- [ ] postman-collection.json

## Testing Scripts

- [ ] `npm run dev` works
- [ ] `npm run build` works
- [ ] `npm run prisma:generate` works
- [ ] `npm start` works (after build)

## Next Steps After Setup

### Development
1. [ ] Read [QUICKSTART.md](./QUICKSTART.md)
2. [ ] Review [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
3. [ ] Understand [ARCHITECTURE.md](./ARCHITECTURE.md)
4. [ ] Start making changes to src/

### Adding Features
1. [ ] Create new validator in src/validators/
2. [ ] Create service logic in src/services/
3. [ ] Create controller in src/controllers/
4. [ ] Create routes in src/routes/
5. [ ] Import routes in src/index.ts

### Deployment
1. [ ] Read [DEPLOYMENT.md](./DEPLOYMENT.md)
2. [ ] Choose hosting platform
3. [ ] Configure environment variables
4. [ ] Setup database on hosting
5. [ ] Deploy application

### Testing
1. [ ] Read [TESTING.md](./TESTING.md)
2. [ ] Write unit tests
3. [ ] Setup CI/CD pipeline
4. [ ] Configure automated tests

## Common First Changes

### Change Server Port
```bash
# In .env
PORT=3001
```
- [ ] Update base_url in Postman

### Add New User Fields
1. [ ] Update prisma/schema.prisma
2. [ ] Run: `npm run prisma:migrate`
3. [ ] Update types in src/types/index.ts
4. [ ] Update validators in src/validators/index.ts
5. [ ] Update services to handle new fields

### Change File Upload Limits
```bash
# In .env
MAX_FILE_SIZE=10485760  # 10MB instead of 5MB
```
- [ ] Restart server: `npm run dev`

### Customize Validation Rules
Edit src/validators/index.ts:
- [ ] Adjust password complexity
- [ ] Change field length requirements
- [ ] Add new validation rules

## Troubleshooting Quick Links

If you encounter issues:

- **Database connection**: See [TROUBLESHOOTING.md](./TROUBLESHOOTING.md#database-connection-issues)
- **Port already in use**: See [TROUBLESHOOTING.md](./TROUBLESHOOTING.md#issue-port-3000-already-in-use)
- **File upload fails**: See [TROUBLESHOOTING.md](./TROUBLESHOOTING.md#file-upload-issues)
- **JWT errors**: See [TROUBLESHOOTING.md](./TROUBLESHOOTING.md#jwt--authentication-issues)
- **Environment issues**: See [TROUBLESHOOTING.md](./TROUBLESHOOTING.md#environment-variables-issues)

## Performance Checklist

Before production:

- [ ] Add database indexes
- [ ] Enable response caching
- [ ] Optimize image compression
- [ ] Setup monitoring
- [ ] Configure logging
- [ ] Add rate limiting
- [ ] Setup error tracking
- [ ] Enable HTTPS

## Security Checklist

Before production:

- [ ] Update JWT_SECRET to strong value
- [ ] Set NODE_ENV=production
- [ ] Enable CORS restrictions
- [ ] Validate all inputs
- [ ] Sanitize file uploads
- [ ] Setup SSL certificate
- [ ] Configure firewall rules
- [ ] Enable database backups
- [ ] Setup password requirements
- [ ] Enable rate limiting

## Documentation Checklist

- [ ] Read main [README.md](./README.md)
- [ ] Review [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
- [ ] Study [ARCHITECTURE.md](./ARCHITECTURE.md)
- [ ] Check [ENV_CONFIGURATION.md](./ENV_CONFIGURATION.md)
- [ ] Understand [FILE_STRUCTURE.md](./FILE_STRUCTURE.md)
- [ ] Review [DEPLOYMENT.md](./DEPLOYMENT.md)
- [ ] Study [TESTING.md](./TESTING.md)
- [ ] Check [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)

## Getting Help

If stuck:
1. [ ] Check [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)
2. [ ] Review error messages in detail
3. [ ] Check environment variables are set correctly
4. [ ] Verify MySQL is running
5. [ ] Look at server logs: `npm run dev`
6. [ ] Check Postman request format
7. [ ] Review code comments in src/

## Final Verification

```bash
# Run all checks
npm run dev              # Server starts
curl http://localhost:3000/health  # Health check
npm run build           # Build succeeds
npm run prisma:generate # Prisma updated
```

- [ ] All commands execute successfully
- [ ] No error messages
- [ ] Ready for development!

---

## Success! 🎉

Your Node User Management API is now set up and ready to use!

**Next Step**: [Read the Quick Start Guide](./QUICKSTART.md)

---

**Estimated Setup Time**: 15-20 minutes
**Support**: See [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) or individual documentation files
