# Project File Structure

Complete file structure of the Node User Management API project.

## Directory Tree

```
node-user-management-api/
│
├── src/
│   ├── config/
│   │   └── index.ts                 # Configuration management
│   │
│   ├── controllers/
│   │   ├── authController.ts        # Authentication endpoints logic
│   │   └── userController.ts        # User endpoints logic
│   │
│   ├── events/
│   │   └── index.ts                 # Event emitter and handlers
│   │
│   ├── middleware/
│   │   ├── auth.ts                  # JWT authentication middleware
│   │   └── validation.ts            # Request validation middleware
│   │
│   ├── routes/
│   │   ├── authRoutes.ts            # Auth endpoint routes
│   │   └── userRoutes.ts            # User endpoint routes
│   │
│   ├── services/
│   │   ├── authService.ts           # Authentication business logic
│   │   └── userService.ts           # User management business logic
│   │
│   ├── types/
│   │   └── index.ts                 # TypeScript type definitions
│   │
│   ├── utils/
│   │   ├── jwt.ts                   # JWT token utilities
│   │   ├── password.ts              # Password hashing utilities
│   │   ├── fileHandler.ts           # File upload utilities
│   │   └── response.ts              # API response formatting
│   │
│   ├── validators/
│   │   └── index.ts                 # Joi validation schemas
│   │
│   └── index.ts                     # Application entry point
│
├── prisma/
│   ├── schema.prisma                # Prisma database schema
│   └── seed.ts                      # Database seeding script
│
├── uploads/                         # Uploaded files directory (gitignored)
│
├── .env.example                     # Example environment variables
├── .gitignore                       # Git ignore patterns
├── tsconfig.json                    # TypeScript configuration
├── package.json                     # Dependencies and scripts
│
├── database.sql                     # SQL database schema
├── postman-collection.json          # Postman API collection
│
├── README.md                        # Main project documentation
├── QUICKSTART.md                    # Quick start guide
├── API_DOCUMENTATION.md             # Detailed API documentation
├── ENV_CONFIGURATION.md             # Environment variables guide
├── FILE_STRUCTURE.md                # This file
└── ARCHITECTURE.md                  # Architecture documentation

```

## File Descriptions

### Core Application Files

#### `src/index.ts`
- Application entry point
- Initializes Express server
- Sets up middleware
- Registers routes
- Configures event listeners
- Starts the server

#### `src/config/index.ts`
- Centralized configuration management
- Reads environment variables
- Exports config object used throughout app
- Handles default values

### Controllers

#### `src/controllers/authController.ts`
- Handles authentication requests
- Methods: register, login, logout, refreshToken
- Returns formatted API responses
- Error handling and validation

#### `src/controllers/userController.ts`
- Handles user CRUD operations
- Methods: getMe, getAll, getById, update, delete
- Image upload and crop handling
- Pagination and search support

### Services

#### `src/services/authService.ts`
- Business logic for authentication
- User registration with validation
- Login with password verification
- Token generation and refresh
- Event emission for auth actions

#### `src/services/userService.ts`
- Business logic for user management
- User CRUD operations
- Image management
- Pagination queries
- Avatar management

### Routes

#### `src/routes/authRoutes.ts`
- Defines authentication endpoints
- Public routes: register, login, refresh-token
- Protected routes: logout
- Multer configuration for image upload

#### `src/routes/userRoutes.ts`
- Defines user management endpoints
- Protected routes with authentication
- Image upload and crop endpoints
- Pagination query handling

### Middleware

#### `src/middleware/auth.ts`
- JWT token verification
- Request authentication
- Global error handler
- Sets userId and email on request

#### `src/middleware/validation.ts`
- Joi schema validation
- Request body validation
- Comprehensive error responses

### Utilities

#### `src/utils/jwt.ts`
- Token generation (access and refresh)
- Token verification
- Token decoding

#### `src/utils/password.ts`
- Password hashing with bcryptjs
- Password comparison
- Secure password handling

#### `src/utils/fileHandler.ts`
- File upload utilities
- Image cropping with sharp
- Thumbnail generation
- Image optimization
- File deletion

#### `src/utils/response.ts`
- Standardized API response formatting
- Success response builder
- Error response builder

### Events

#### `src/events/index.ts`
- Custom event emitter class
- Event definitions (user, image events)
- Event emission methods
- Event listener setup

### Types

#### `src/types/index.ts`
- TypeScript interfaces
- Request/Response types
- API response types
- Pagination types
- JWT payload types

### Validators

#### `src/validators/index.ts`
- Joi validation schemas
- Register validation
- Login validation
- Update user validation
- Image crop validation
- Pagination validation

### Database

#### `prisma/schema.prisma`
- Prisma ORM data model
- Database tables definition
- Relationships and constraints
- Indexes

#### `prisma/seed.ts`
- Sample data seeding
- Development database population
- Example users and profiles

### Configuration Files

#### `tsconfig.json`
- TypeScript compiler options
- Target ES2020
- Module system configuration
- Path mapping

#### `package.json`
- Project metadata
- Dependencies
- DevDependencies
- NPM scripts

#### `.gitignore`
- Ignored files and directories
- node_modules/
- dist/
- .env
- uploads/

#### `.env.example`
- Template for environment variables
- Default values
- Variable descriptions

### Documentation Files

#### `README.md`
- Project overview
- Features list
- Tech stack
- Installation instructions
- Project structure overview

#### `QUICKSTART.md`
- 5-minute setup guide
- Prerequisites
- Step-by-step instructions
- Troubleshooting
- Available scripts

#### `API_DOCUMENTATION.md`
- Complete API endpoint reference
- Request/response examples
- Parameter descriptions
- Status codes
- cURL examples

#### `ENV_CONFIGURATION.md`
- Environment variable reference
- Configuration descriptions
- Example values
- Security best practices
- Production setup

#### `FILE_STRUCTURE.md`
- This file
- Project structure overview
- File descriptions

#### `ARCHITECTURE.md`
- System architecture
- Data flow diagrams
- Design patterns
- Scalability considerations

### Data Files

#### `database.sql`
- Complete database schema
- Table definitions
- Relationships
- Indexes
- Sample data insertion

#### `postman-collection.json`
- Postman API collection
- All endpoints preconfigured
- Environment variables
- Authentication setup
- Example requests and responses

## File Organization Principles

### By Layer (Separation of Concerns)
- **controllers/**: Handle HTTP requests and responses
- **services/**: Contain business logic
- **routes/**: Define API endpoints
- **middleware/**: Process requests
- **utils/**: Reusable utility functions
- **events/**: Event handling
- **validators/**: Input validation

### By Feature
- **auth**: Register, login, logout, token refresh
- **users**: CRUD, profile, search, pagination
- **images**: Upload, crop, thumbnail, optimization

### Configuration and Setup
- **config/**: Environment and app configuration
- **prisma/**: Database setup and migrations
- **root**: Configuration files (tsconfig, package.json)

## Adding New Features

### Add a New Endpoint

1. **Create validator** in `src/validators/index.ts`
2. **Create service** in `src/services/`
3. **Create controller** in `src/controllers/`
4. **Create routes** in `src/routes/`
5. **Add to main routes** in `src/index.ts`

### Add a New Event

1. **Define event type** in `src/events/index.ts`
2. **Add emit method** in `src/events/index.ts`
3. **Add listener method** in `src/events/index.ts`
4. **Setup listener** in `src/index.ts`
5. **Emit in services** where action occurs

### Add a New Database Model

1. **Update schema** in `prisma/schema.prisma`
2. **Generate Prisma client**: `npm run prisma:generate`
3. **Create migration**: `npm run prisma:migrate`
4. **Create service** for new model in `src/services/`
5. **Create controller** in `src/controllers/`
6. **Create routes** in `src/routes/`

## Dependencies

### Production Dependencies
- **@prisma/client**: Database ORM
- **bcryptjs**: Password hashing
- **cors**: Cross-origin resource sharing
- **dotenv**: Environment variables
- **express**: Web framework
- **joi**: Schema validation
- **jsonwebtoken**: JWT authentication
- **multer**: File upload handling
- **sharp**: Image processing

### Development Dependencies
- **@types/***: TypeScript type definitions
- **prisma**: Prisma CLI
- **ts-node**: TypeScript execution
- **ts-node-dev**: Development with auto-reload
- **typescript**: TypeScript compiler

## Build Output

After running `npm run build`, TypeScript compiles to `dist/` directory:

```
dist/
├── config/
├── controllers/
├── events/
├── middleware/
├── routes/
├── services/
├── types/
├── utils/
├── validators/
└── index.js
```

## Running the Application

### Development
```bash
npm run dev
```

### Production
```bash
npm run build
npm start
```

## Database Setup

1. Run SQL from `database.sql`
2. Or use Prisma: `npm run prisma:migrate`
3. Seed data: `npm run prisma:seed`

## API Testing

Import `postman-collection.json` into Postman for testing all endpoints.

---

For more details, see individual file documentation and inline code comments.
