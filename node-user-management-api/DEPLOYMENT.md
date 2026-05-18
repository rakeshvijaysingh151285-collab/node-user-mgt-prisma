# Deployment & Hosting Guide

## Local Development Setup

### Prerequisites
- Node.js 16 or higher
- MySQL 8.0 or higher
- npm or yarn

### Quick Start
```bash
cd node-user-management-api

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Update .env with your settings
nano .env

# Setup database
mysql -u root -p < database.sql

# Generate Prisma client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Start development server
npm run dev
```

The API will be available at `http://localhost:3000`

---

## Docker Deployment

### Build Docker Image

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci --only=production

# Copy source
COPY . .

# Build TypeScript
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

Create `.dockerignore`:
```
node_modules
dist
.env
.env.local
uploads/*
.git
.gitignore
README.md
```

### Build and Run

```bash
# Build image
docker build -t user-api:1.0.0 .

# Run container
docker run -p 3000:3000 \
  -e DATABASE_URL=mysql://user:pass@host:3306/db \
  -e JWT_SECRET=your_secret \
  -e NODE_ENV=production \
  user-api:1.0.0
```

### Docker Compose

Create `docker-compose.yml`:
```yaml
version: '3.8'

services:
  mysql:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: rootpassword
      MYSQL_DATABASE: user_management_db
      MYSQL_USER: appuser
      MYSQL_PASSWORD: apppassword
    ports:
      - "3306:3306"
    volumes:
      - mysql_data:/var/lib/mysql
      - ./database.sql:/docker-entrypoint-initdb.d/schema.sql
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "localhost"]
      timeout: 20s
      retries: 10

  api:
    build: .
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: mysql://appuser:apppassword@mysql:3306/user_management_db
      JWT_SECRET: your_jwt_secret_key_change_in_production
      NODE_ENV: production
      UPLOAD_DIR: /app/uploads
    depends_on:
      mysql:
        condition: service_healthy
    volumes:
      - ./uploads:/app/uploads
    restart: unless-stopped

volumes:
  mysql_data:
```

Run with Docker Compose:
```bash
docker-compose up -d
```

---

## Heroku Deployment

### Prerequisites
- Heroku CLI installed
- Heroku account

### Setup

1. **Create Heroku app**
```bash
heroku create your-app-name
heroku addons:create cleardb:ignite  # MySQL add-on
```

2. **Configure environment**
```bash
heroku config:set JWT_SECRET=your_secret_key
heroku config:set NODE_ENV=production
```

3. **Create Procfile**
```
web: npm start
```

4. **Add build script to package.json**
```json
{
  "engines": {
    "node": "18.x"
  },
  "scripts": {
    "heroku-postbuild": "npm run build"
  }
}
```

5. **Deploy**
```bash
git push heroku main
heroku logs --tail
```

---

## AWS Deployment (EC2)

### Setup EC2 Instance

1. **Launch instance**
   - AMI: Ubuntu 20.04 LTS
   - Instance type: t2.micro (or larger)
   - Security group: Allow ports 22, 80, 443, 3306

2. **Connect and setup**
```bash
# Update system
sudo apt update
sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install MySQL
sudo apt install -y mysql-server

# Install Nginx (reverse proxy)
sudo apt install -y nginx

# Install PM2
sudo npm install -g pm2
```

3. **Setup application**
```bash
# Clone repository
git clone your-repo
cd node-user-management-api

# Install dependencies
npm install

# Build
npm run build

# Setup MySQL
mysql -u root -p < database.sql

# Start with PM2
pm2 start dist/index.js --name "user-api"
pm2 startup
pm2 save
```

4. **Configure Nginx**
Create `/etc/nginx/sites-available/api`:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable and restart:
```bash
sudo ln -s /etc/nginx/sites-available/api /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

5. **SSL Certificate (Let's Encrypt)**
```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

---

## DigitalOcean Deployment

### Using App Platform

1. **Create App**
   - Connect GitHub repository
   - Select Node.js runtime
   - Set environment variables
   - Deploy

### Using Droplet

Similar to AWS EC2:
```bash
# Create droplet (Ubuntu 20.04, 2GB RAM minimum)
# SSH into droplet
ssh root@your-droplet-ip

# Follow AWS EC2 setup steps
```

---

## Production Checklist

### Before Deployment

- [ ] Update JWT_SECRET to strong random value
- [ ] Set NODE_ENV=production
- [ ] Configure DATABASE_URL for production database
- [ ] Set appropriate file upload limits
- [ ] Configure CORS_ORIGIN for frontend domain
- [ ] Enable HTTPS/SSL certificate
- [ ] Setup database backups
- [ ] Configure monitoring and logging
- [ ] Setup error tracking (Sentry, etc.)

### Environment Setup

```env
# Production .env
PORT=3000
NODE_ENV=production

DATABASE_URL=mysql://prod_user:strong_password@db.example.com:3306/user_management_db

JWT_SECRET=<generate_strong_random_key>
JWT_EXPIRE=7d

MAX_FILE_SIZE=10485760
ALLOWED_FILE_TYPES=image/jpeg,image/png,image/webp
UPLOAD_DIR=/var/www/uploads

IMAGE_CROP_QUALITY=85
IMAGE_MAX_WIDTH=1200
IMAGE_MAX_HEIGHT=1200
THUMBNAIL_WIDTH=300
THUMBNAIL_HEIGHT=300

CORS_ORIGIN=https://yourdomain.com,https://www.yourdomain.com
```

### Security Hardening

1. **Firewall Rules**
   - Allow: 22 (SSH), 80 (HTTP), 443 (HTTPS)
   - Deny: All other ports

2. **Database Security**
   - Strong passwords
   - Limited user permissions
   - Network access restrictions
   - Regular backups

3. **Application Security**
   - Regular dependency updates
   - Vulnerability scanning
   - Rate limiting
   - CORS restrictions

4. **Monitoring**
   ```bash
   # Install monitoring tools
   npm install pm2-logrotate
   pm2 install pm2-logrotate
   
   # View logs
   pm2 logs user-api
   ```

---

## Scaling Strategies

### Horizontal Scaling (Multiple Instances)

1. **Load Balancer (Nginx)**
```nginx
upstream api_backend {
    server api1.example.com:3000;
    server api2.example.com:3000;
    server api3.example.com:3000;
}

server {
    listen 80;
    
    location / {
        proxy_pass http://api_backend;
    }
}
```

2. **Shared Database**
   - All instances connect to same MySQL
   - No local session storage (using JWT)

3. **File Storage**
   - Use S3 or cloud storage instead of local filesystem
   - Shared uploads directory (NFS)

### Vertical Scaling

1. **Database Optimization**
   - Add indexes
   - Optimize queries
   - Connection pooling

2. **Caching Layer**
   ```bash
   # Add Redis
   npm install redis ioredis
   ```

3. **CDN**
   - CloudFlare for images
   - Serve static content from edge

---

## Monitoring & Maintenance

### Logging

```bash
# View logs
pm2 logs user-api

# Save logs
pm2 logs user-api > logs/app.log

# Log rotation
npm install pm2-logrotate
```

### Monitoring Tools

1. **PM2 Plus** (Recommended)
```bash
pm2 web
# Access at http://localhost:9615
```

2. **New Relic**
```bash
npm install newrelic
# Add require('newrelic') at top of index.ts
```

3. **Sentry** (Error tracking)
```bash
npm install @sentry/node
```

### Database Maintenance

```sql
-- Optimize tables
OPTIMIZE TABLE User;
OPTIMIZE TABLE UserProfile;
OPTIMIZE TABLE UserImage;

-- Check database size
SELECT table_name, ROUND(((data_length + index_length) / 1024 / 1024), 2) AS size_mb
FROM information_schema.tables 
WHERE table_schema = 'user_management_db';
```

### Backup Strategy

```bash
# MySQL backup
mysqldump -u root -p user_management_db > backup-$(date +%Y%m%d).sql

# Automated daily backup
0 2 * * * /usr/bin/mysqldump -u root -p user_management_db > /backups/db-$(date +\%Y\%m\%d).sql
```

---

## Troubleshooting

### Connection Refused
```bash
# Check if server is running
pm2 list

# Restart
pm2 restart user-api

# View logs
pm2 logs user-api
```

### Database Connection Error
```bash
# Test MySQL connection
mysql -h your-host -u user -p password

# Check environment variables
echo $DATABASE_URL
```

### File Upload Issues
```bash
# Check permissions
ls -la uploads/

# Fix permissions
chmod 755 uploads/
chmod 644 uploads/*
```

### Memory Issues
```bash
# Monitor memory
pm2 monit

# Increase heap size
pm2 start dist/index.js --node-args="--max-old-space-size=1024"
```

---

## Performance Optimization

### API Response Time

1. **Database Queries**
   - Add indexes
   - Select only needed fields
   - Use pagination

2. **Image Optimization**
   - Reduce file size with Sharp
   - Use thumbnails
   - Lazy loading

3. **Caching**
   - Response caching
   - Database query caching

### Load Testing

```bash
# Install Apache Bench
sudo apt install apache2-utils

# Test endpoint
ab -n 1000 -c 10 http://localhost:3000/api/users/me
```

---

## Rollback Strategy

```bash
# Keep previous build
pm2 start dist/index.js --name "user-api-v2" --instance_var INSTANCE_ID

# Switch traffic
# Update load balancer or DNS

# Monitor new version
pm2 logs user-api-v2

# Rollback if needed
pm2 switch-exec user-api user-api-v2
```

---

## Support & Resources

- [PM2 Documentation](https://pm2.keymetrics.io/)
- [Heroku Deployment](https://devcenter.heroku.com/)
- [AWS EC2 Guide](https://docs.aws.amazon.com/ec2/)
- [DigitalOcean Docs](https://docs.digitalocean.com/)
- [Docker Documentation](https://docs.docker.com/)

For development questions, see [README.md](./README.md)
