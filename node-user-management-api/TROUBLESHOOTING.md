# Troubleshooting Guide

## Common Issues & Solutions

## Installation Issues

### Issue: npm install fails

**Problem**: Dependencies fail to install

**Solutions**:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules
rm -rf node_modules

# Reinstall
npm install

# Or use yarn
yarn install

# Check Node version
node -v  # Should be 16+
npm -v
```

### Issue: Python not found (Windows)

**Problem**: Building native modules requires Python

**Solution**:
```bash
# Windows: Install python-windows-build-tools
npm install --global windows-build-tools

# Or install Visual Studio Build Tools separately
# Then retry: npm install
```

---

## Database Connection Issues

### Issue: Error: connect ECONNREFUSED 127.0.0.1:3306

**Problem**: MySQL is not running or unreachable

**Solutions**:
```bash
# Check if MySQL is running
# Windows
netstat -an | findstr 3306

# Linux/Mac
lsof -i :3306

# Start MySQL
# Windows (with MySQL installer)
net start MySQL80

# Linux
sudo systemctl start mysql

# Mac with Homebrew
brew services start mysql-server

# Verify connection
mysql -u root -p

# Test from Node
npx prisma db push
```

### Issue: Authentication failed for user 'root'@'localhost'

**Problem**: Wrong password or missing authentication

**Solution**:
```bash
# Check .env DATABASE_URL format
# Correct format: mysql://username:password@host:port/database

# Test credentials
mysql -u root -p your_password

# Update .env
DATABASE_URL=mysql://root:correctpassword@localhost:3306/user_management_db

# Retry connection
npm run prisma:migrate
```

### Issue: Unknown database 'user_management_db'

**Problem**: Database doesn't exist

**Solutions**:
```bash
# Create database manually
mysql -u root -p
CREATE DATABASE user_management_db;
EXIT;

# Or use SQL file
mysql -u root -p < database.sql

# Then run Prisma
npm run prisma:migrate
```

---

## Environment Variables Issues

### Issue: Cannot find module: env variables not loaded

**Problem**: .env file not found or not loaded

**Solutions**:
```bash
# Check .env exists
ls -la .env

# Copy from example
cp .env.example .env

# Edit with correct values
nano .env

# Verify variables are set
echo $DATABASE_URL

# Restart dev server
npm run dev
```

### Issue: JWT_SECRET not set

**Problem**: Empty or missing JWT secret

**Solution**:
```bash
# Generate strong secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Add to .env
JWT_SECRET=your_generated_secret_here
```

---

## Build & Compilation Issues

### Issue: TypeScript compilation error

**Problem**: TS compiler errors

**Solutions**:
```bash
# Check TypeScript version
npx tsc --version

# Clear dist folder
rm -rf dist/

# Rebuild
npm run build

# Check tsconfig.json
cat tsconfig.json

# Strict mode issues?
# Edit tsconfig.json: "strict": false (development only)
```

### Issue: Cannot find name 'express'

**Problem**: Type definitions not installed

**Solution**:
```bash
# Install types
npm install --save-dev @types/express @types/node

# Generate Prisma client
npm run prisma:generate

# Rebuild
npm run build
```

---

## Runtime Issues

### Issue: Port 3000 already in use

**Problem**: Another process using port 3000

**Solutions**:
```bash
# Find process using port
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -i :3000
kill -9 <PID>

# Or use different port
PORT=3001 npm run dev
```

### Issue: Server crashes immediately

**Problem**: Application exits on startup

**Solutions**:
```bash
# Check logs
npm run dev  # Look at console output

# Common issues:
# 1. Database not running
# 2. .env not configured
# 3. Port in use
# 4. Syntax errors

# Enable debug mode
DEBUG=* npm run dev

# Check file permissions
chmod 755 uploads/
```

---

## JWT & Authentication Issues

### Issue: Invalid or expired token

**Problem**: Token verification fails

**Solutions**:
```bash
# Verify JWT_SECRET matches in .env
echo $JWT_SECRET

# Generate new test token manually
node -e "
const jwt = require('jsonwebtoken');
const token = jwt.sign(
  { id: 'test-user', email: 'test@example.com' },
  process.env.JWT_SECRET,
  { expiresIn: '7d' }
);
console.log(token);
"

# Check token expiration
node -e "
const jwt = require('jsonwebtoken');
const token = 'your_token_here';
const decoded = jwt.decode(token, {complete: true});
console.log(decoded.payload);
"
```

### Issue: No token provided

**Problem**: Authorization header missing

**Solution**:
```bash
# Correct format: Authorization: Bearer <token>
curl -H "Authorization: Bearer eyJhbGc..." http://localhost:3000/api/users/me

# In Postman:
# - Authorization tab
# - Type: Bearer Token
# - Token field: paste your token
```

---

## File Upload Issues

### Issue: File upload fails - ENOENT

**Problem**: uploads directory doesn't exist

**Solution**:
```bash
# Create uploads directory
mkdir -p uploads

# Or run application first to auto-create
npm run dev
```

### Issue: File too large

**Problem**: File exceeds MAX_FILE_SIZE

**Solutions**:
```bash
# Check limit in .env
cat .env | grep MAX_FILE_SIZE

# Default is 5MB. Change if needed:
# MAX_FILE_SIZE=10485760  # 10MB

# Also check browser/HTTP client limits
# Nginx limit_client_body_size
# Express payload limits
```

### Issue: File type not allowed

**Problem**: File MIME type not in ALLOWED_FILE_TYPES

**Solution**:
```bash
# Check allowed types in .env
cat .env | grep ALLOWED_FILE_TYPES

# Update if needed:
# ALLOWED_FILE_TYPES=image/jpeg,image/png,image/webp,image/gif

# Restart server
npm run dev
```

### Issue: Permission denied when saving file

**Problem**: No write permissions on uploads directory

**Solution**:
```bash
# Fix permissions (Unix/Linux)
chmod 755 uploads/
chmod 644 uploads/*

# Or create with correct permissions
mkdir -p uploads
chmod 775 uploads

# Windows: Right-click → Properties → Security
```

---

## Prisma Issues

### Issue: Prisma schema validation failed

**Problem**: Error in prisma/schema.prisma

**Solutions**:
```bash
# Check schema syntax
npx prisma validate

# Format schema
npx prisma format

# Common issues:
# - Missing @id decorator
# - Incorrect field types
# - Invalid relationships
```

### Issue: Migration fails

**Problem**: Error during migration

**Solutions**:
```bash
# Check migration status
npx prisma migrate status

# Reset database (⚠️ deletes all data)
npx prisma migrate reset

# View pending migrations
npx prisma migrate diff --from-schema-datamodel prisma/schema.prisma

# Create new migration
npx prisma migrate dev --name add_new_field
```

### Issue: Prisma client out of date

**Problem**: Changes to schema not reflected in client

**Solution**:
```bash
# Regenerate Prisma client
npm run prisma:generate

# Or
npx prisma generate
```

---

## API Response Issues

### Issue: Getting null in response

**Problem**: Password not being excluded from response

**Solution**:
```typescript
// In services, filter password:
const { password, ...userWithoutPassword } = user;
return userWithoutPassword;

// Or in Prisma queries:
const user = await prisma.user.findUnique({
  where: { id: userId },
  select: {
    id: true,
    email: true,
    firstName: true,
    // password NOT selected
  }
});
```

### Issue: CORS error in browser

**Problem**: CORS_ORIGIN not configured correctly

**Solutions**:
```bash
# Check .env CORS_ORIGIN
cat .env | grep CORS_ORIGIN

# Should match frontend URL exactly
# http://localhost:3000 (not https)

# For development:
CORS_ORIGIN=http://localhost:3000

# For production:
CORS_ORIGIN=https://yourdomain.com,https://www.yourdomain.com

# Allow all (development only):
CORS_ORIGIN=*

# Restart server
npm run dev
```

---

## Performance Issues

### Issue: Slow response times

**Problem**: Queries taking too long

**Solutions**:
```bash
# Check database indexes
SHOW INDEX FROM User;

# Add indexes if missing
ALTER TABLE User ADD INDEX idx_email (email);
ALTER TABLE User ADD INDEX idx_status (status);

# Check slow query log
SET GLOBAL slow_query_log = 'ON';
SET GLOBAL long_query_time = 2;

# Monitor with PM2
pm2 monit user-api

# Profile with DEBUG
DEBUG=sql:* npm run dev
```

### Issue: High memory usage

**Problem**: Application using too much RAM

**Solutions**:
```bash
# Monitor memory
pm2 monit

# Increase heap size
pm2 start dist/index.js --node-args="--max-old-space-size=2048"

# Check for memory leaks
# Use node --inspect and Chrome DevTools
```

---

## Docker Issues

### Issue: Docker build fails

**Problem**: Build process errors

**Solutions**:
```bash
# Clear docker cache
docker system prune -a

# Build with verbose output
docker build -t user-api:1.0.0 . --progress=plain

# Check Dockerfile syntax
docker run --rm -i hadolint/hadolint < Dockerfile
```

### Issue: Docker container can't connect to MySQL

**Problem**: Network isolation

**Solution**:
```bash
# Use docker-compose instead
docker-compose up -d

# Or connect to host network
docker run -p 3000:3000 \
  -e DATABASE_URL=mysql://user:pass@host.docker.internal:3306/db \
  user-api:1.0.0
```

---

## Git & Deployment Issues

### Issue: .env file in git history

**Problem**: Secrets exposed

**Solution**:
```bash
# Remove from history (caution!)
git filter-branch --tree-filter 'rm -f .env' HEAD

# Or use BFG Repo-Cleaner
bfg --delete-files .env

# Add to .gitignore
echo ".env" >> .gitignore
git add .gitignore
git commit -m "Add .env to gitignore"
```

### Issue: Deployment fails

**Problem**: Application won't start on server

**Solutions**:
```bash
# Check logs
pm2 logs user-api

# SSH into server
ssh user@host

# Check environment
echo $NODE_ENV
echo $DATABASE_URL

# Restart service
pm2 restart user-api

# View process status
pm2 status
```

---

## Testing Issues

### Issue: Tests timeout

**Problem**: Tests not completing in time

**Solution**:
```typescript
// Increase timeout
jest.setTimeout(10000);

// Or in jest.config.js
testTimeout: 10000
```

### Issue: Database connection in tests

**Problem**: Tests fail due to DB connection

**Solution**:
```typescript
// Mock database
jest.mock('@prisma/client', () => ({
  PrismaClient: jest.fn(() => ({
    user: {
      findUnique: jest.fn()
    }
  }))
}));
```

---

## Getting Help

### Debug Information to Collect

Before reporting issues:

```bash
# System info
node -v
npm -v
mysql --version

# Application logs
npm run dev 2>&1 | head -100

# Environment
cat .env (without secrets)

# Database status
mysql -u root -p -e "SELECT VERSION();"

# Error messages
# Full stack trace from console
```

### Resources

- [Node.js Documentation](https://nodejs.org/docs/)
- [Express.js Guide](https://expressjs.com/)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [JWT Guide](https://jwt.io/)

### Creating an Issue

Include:
1. Error message (full stack trace)
2. Steps to reproduce
3. System information (Node, npm, OS versions)
4. Code snippet showing the issue
5. .env configuration (without secrets)

---

For more troubleshooting, see other documentation files in the root directory.
