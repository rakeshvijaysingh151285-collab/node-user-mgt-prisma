# Node User Management API

A production-ready Node.js API for user management with image handling, JWT authentication, and event system.

## Features

- ✅ User Registration with image upload and crop
- ✅ User Login/Logout with JWT authentication
- ✅ User List with pagination
- ✅ Image upload and automatic crop
- ✅ Validation using Joi schema validation
- ✅ Event system for user actions
- ✅ Prisma ORM with MySQL
- ✅ TypeScript support
- ✅ Environment configuration
- ✅ Error handling
- ✅ CORS enabled

## Tech Stack

- **Runtime:** Node.js
- **Language:** JavaScript (ES6+)
- **Framework:** Express.js
- **Database:** MySQL
- **ORM:** Prisma
- **Authentication:** JWT
- **Image Processing:** Sharp
- **Validation:** Joi
- **Password Hashing:** bcryptjs

## Installation

### Prerequisites
- Node.js (v16+)
- MySQL (v8+)
- npm or yarn

### Setup Steps

1. **Clone/Navigate to the project**
   ```bash
   cd node-user-management-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your configuration

4. **Setup Database**
   ```bash
   npm run prisma:migrate
   ```

5. **Generate Prisma Client**
   ```bash
   npm run prisma:generate
   ```

6. **Run the development server**
   ```bash
   npm run dev
   ```

The server will start at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user with image
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Users
- `GET /api/users` - Get all users (paginated)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user profile
- `DELETE /api/users/:id` - Delete user

### Image Operations
- `POST /api/images/crop` - Crop uploaded image
- `GET /api/images/:filename` - Get image

## Project Structure

```
src/
├── config/          # Configuration files
├── controllers/     # Route controllers
├── events/          # Event emitters and handlers
├── middleware/      # Express middleware
├── routes/          # API routes
├── services/        # Business logic
├── types/           # TypeScript type definitions
├── utils/           # Utility functions
├── validators/      # Joi validation schemas
└── index.ts         # Entry point
prisma/
├── schema.prisma    # Prisma schema
└── seed.ts          # Database seeding
uploads/             # Image upload directory
```

## Postman Collection

Import the provided Postman collection to test all API endpoints. See `postman-collection.json`

## Database Schema

The API includes the following main tables:
- `users` - User accounts and profiles
- `user_profiles` - Extended user information
- `user_images` - Uploaded user images

## Environment Variables

See `.env.example` for all configuration options.

## Event System

The API emits events for:
- User registration
- User login
- User logout
- Image upload
- User deletion

## Error Handling

All errors are returned in a consistent format:
```json
{
  "success": false,
  "message": "Error message",
  "statusCode": 400,
  "data": null
}
```

## Authentication

The API uses JWT tokens for authentication. Include the token in the Authorization header:
```
Authorization: Bearer <token>
```

## License

MIT
