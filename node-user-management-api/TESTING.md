# Testing Guide

## Unit Testing Setup

### Install Testing Dependencies

```bash
npm install --save-dev jest @types/jest ts-jest @types/node
```

### Create jest.config.js

```javascript
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src'],
  testMatch: ['**/__tests__/**/*.ts', '**/?(*.)+(spec|test).ts'],
  moduleFileExtensions: ['ts', 'js', 'json'],
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/*.d.ts',
    '!src/index.ts'
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80
    }
  }
};
```

### Example Unit Tests

#### Password Utility Test
```typescript
// src/utils/__tests__/password.test.ts
import { hashPassword, comparePassword } from '../password';

describe('Password Utilities', () => {
  it('should hash password', async () => {
    const password = 'TestPassword123';
    const hashed = await hashPassword(password);
    
    expect(hashed).not.toBe(password);
    expect(hashed.length).toBeGreaterThan(0);
  });

  it('should compare password correctly', async () => {
    const password = 'TestPassword123';
    const hashed = await hashPassword(password);
    
    const matches = await comparePassword(password, hashed);
    expect(matches).toBe(true);
  });

  it('should not match wrong password', async () => {
    const password = 'TestPassword123';
    const hashed = await hashPassword(password);
    
    const matches = await comparePassword('WrongPassword', hashed);
    expect(matches).toBe(false);
  });
});
```

#### JWT Utility Test
```typescript
// src/utils/__tests__/jwt.test.ts
import { generateToken, verifyToken } from '../jwt';

describe('JWT Utilities', () => {
  it('should generate token', () => {
    const token = generateToken('user-123', 'user@example.com');
    expect(token).toBeDefined();
    expect(typeof token).toBe('string');
  });

  it('should verify valid token', () => {
    const token = generateToken('user-123', 'user@example.com');
    const decoded = verifyToken(token);
    
    expect(decoded.id).toBe('user-123');
    expect(decoded.email).toBe('user@example.com');
  });

  it('should reject invalid token', () => {
    expect(() => {
      verifyToken('invalid.token.here');
    }).toThrow('Invalid or expired token');
  });
});
```

### Running Tests

```bash
# Run all tests
npm test

# Run specific test file
npm test password.test.ts

# Run with coverage
npm test -- --coverage

# Watch mode
npm test -- --watch
```

---

## Integration Testing

### Setup Test Database

```bash
# Create test database
mysql -u root -p -e "CREATE DATABASE user_management_db_test;"

# Run migrations
DATABASE_URL=mysql://root:password@localhost/user_management_db_test npm run prisma:migrate
```

### Example Integration Test

```typescript
// src/services/__tests__/authService.test.ts
import { authService } from '../authService';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

describe('AuthService Integration Tests', () => {
  beforeAll(async () => {
    // Setup
  });

  afterAll(async () => {
    // Cleanup
    await prisma.$disconnect();
  });

  it('should register user successfully', async () => {
    const result = await authService.register({
      email: 'test@example.com',
      password: 'Password123',
      confirmPassword: 'Password123',
      firstName: 'Test',
      lastName: 'User'
    });

    expect(result.token).toBeDefined();
    expect(result.user.email).toBe('test@example.com');
  });

  it('should not register duplicate email', async () => {
    await authService.register({
      email: 'duplicate@example.com',
      password: 'Password123',
      confirmPassword: 'Password123',
      firstName: 'Test',
      lastName: 'User'
    });

    expect(async () => {
      await authService.register({
        email: 'duplicate@example.com',
        password: 'Password123',
        confirmPassword: 'Password123',
        firstName: 'Test',
        lastName: 'User'
      });
    }).rejects.toThrow('User with this email already exists');
  });
});
```

---

## API Testing with Postman

### Test Script Example

In Postman, set up pre-request and test scripts:

```javascript
// Pre-request script - Register user
const randomEmail = `user${Date.now()}@example.com`;

pm.request.body.formdata = [
  { key: 'email', value: randomEmail },
  { key: 'password', value: 'TestPassword123' },
  { key: 'confirmPassword', value: 'TestPassword123' },
  { key: 'firstName', value: 'John' },
  { key: 'lastName', value: 'Doe' }
];

pm.environment.set('testEmail', randomEmail);
```

```javascript
// Test script - Check response
pm.test('Registration successful', function () {
  var jsonData = pm.response.json();
  pm.expect(jsonData.success).to.eql(true);
  pm.expect(jsonData.statusCode).to.eql(201);
});

pm.test('Token returned', function () {
  var jsonData = pm.response.json();
  pm.expect(jsonData.data.token).to.be.a('string');
  pm.environment.set('token', jsonData.data.token);
});
```

---

## Load Testing

### Using Apache Bench

```bash
# Simple load test
ab -n 1000 -c 10 http://localhost:3000/api/health

# With authentication
ab -n 1000 -c 10 -H "Authorization: Bearer $TOKEN" http://localhost:3000/api/users

# Save results
ab -n 1000 -c 10 -g results.tsv http://localhost:3000/api/users
```

### Using Artillery

```bash
npm install -g artillery

# Create load-test.yml
cat > load-test.yml << EOF
config:
  target: "http://localhost:3000"
  phases:
    - duration: 60
      arrivalRate: 10
scenarios:
  - name: "API Test"
    flow:
      - get:
          url: "/api/health"
EOF

# Run test
artillery run load-test.yml
```

### Using wrk

```bash
# Install wrk
# Linux: apt install wrk
# macOS: brew install wrk

# Simple test
wrk -t4 -c100 -d30s http://localhost:3000/api/health

# With Lua script for auth
cat > auth.lua << EOF
request = function()
  wrk.headers["Authorization"] = "Bearer " .. token
  return wrk.format(nil, "/api/users")
end
EOF

wrk -t4 -c100 -d30s -s auth.lua http://localhost:3000
```

---

## Automated Testing CI/CD

### GitHub Actions

Create `.github/workflows/test.yml`:

```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    services:
      mysql:
        image: mysql:8.0
        env:
          MYSQL_ROOT_PASSWORD: root
          MYSQL_DATABASE: test_db
        options: >-
          --health-cmd="mysqladmin ping"
          --health-interval=10s
          --health-timeout=5s
          --health-retries=3
        ports:
          - 3306:3306

    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm install
      
      - name: Run tests
        env:
          DATABASE_URL: mysql://root:root@localhost:3306/test_db
        run: npm test
      
      - name: Upload coverage
        uses: codecov/codecov-action@v2
```

---

## Performance Testing

### Benchmark Script

```typescript
// scripts/benchmark.ts
import axios from 'axios';

const BASE_URL = 'http://localhost:3000/api';

async function benchmark() {
  const iterations = 100;
  const times: number[] = [];

  for (let i = 0; i < iterations; i++) {
    const start = performance.now();
    
    await axios.get(`${BASE_URL}/users?page=1&limit=10`);
    
    const end = performance.now();
    times.push(end - start);
  }

  const avg = times.reduce((a, b) => a + b) / times.length;
  const min = Math.min(...times);
  const max = Math.max(...times);

  console.log(`
    Average: ${avg.toFixed(2)}ms
    Min: ${min.toFixed(2)}ms
    Max: ${max.toFixed(2)}ms
    Requests/sec: ${(1000 / avg).toFixed(2)}
  `);
}

benchmark().catch(console.error);
```

Run:
```bash
ts-node scripts/benchmark.ts
```

---

## Security Testing

### OWASP Security Checks

1. **SQL Injection**
   - Prisma prevents via parameterized queries
   - Test: `' OR '1'='1`

2. **XSS Prevention**
   - Validate input with Joi
   - Sanitize output

3. **CSRF Protection**
   - Use SameSite cookies (future enhancement)

4. **Rate Limiting**
   - Add express-rate-limit (future enhancement)

### Security Test Script

```typescript
// src/__tests__/security.test.ts
describe('Security Tests', () => {
  it('should prevent SQL injection', async () => {
    const maliciousInput = "' OR '1'='1";
    
    const response = await authService.login({
      email: maliciousInput,
      password: maliciousInput
    });

    expect(response).toThrow('Invalid email or password');
  });

  it('should hash password', async () => {
    const user = await authService.register({
      email: 'secure@example.com',
      password: 'SecurePassword123',
      confirmPassword: 'SecurePassword123',
      firstName: 'Test',
      lastName: 'User'
    });

    const dbUser = await prisma.user.findUnique({
      where: { id: user.user.id }
    });

    expect(dbUser?.password).not.toBe('SecurePassword123');
  });
});
```

---

## Debugging

### VS Code Debugging

Create `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Launch Program",
      "program": "${workspaceFolder}/node_modules/ts-node/dist/bin.js",
      "args": ["src/index.ts"],
      "restart": true,
      "console": "integratedTerminal"
    }
  ]
}
```

### Logging

```typescript
// Add debug logging
import debug from 'debug';

const log = debug('app:service');
log('Service initialized');
```

Run with:
```bash
DEBUG=app:* npm run dev
```

---

## Test Coverage

### Generate Coverage Report

```bash
npm test -- --coverage

# Generate HTML report
npm test -- --coverage --collectCoverageFrom="src/**/*.ts"
```

### Coverage Goals

- **Statements**: 80%
- **Branches**: 80%
- **Functions**: 80%
- **Lines**: 80%

---

For more information on testing, see [QUICKSTART.md](./QUICKSTART.md)
