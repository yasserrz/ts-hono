# Project Architecture Guide

## Folder Structure Overview

### `/src`
Main source code directory

#### `/config`
Konfigurasi aplikasi yang terpusat
- Environment variables
- Global configuration
- Database configuration

#### `/routes`
Route handlers dan endpoint logic
- Setiap file mewakili satu resource
- Menggunakan Hono router pattern
- Memisahkan HTTP handling dari business logic

#### `/middleware`
Custom middleware untuk request/response processing
- **context.ts** - Request context middleware (ID, timestamp)
- **error.ts** - Error handling middleware
- **logging.ts** - Request/response logging

#### `/services`
Business logic dan domain logic
- **health.service.ts** - Health check service
- **user.schema.ts** - User validation schema dengan Zod

#### `/types`
TypeScript type definitions
- API response types
- Domain models
- Context types

#### `/utils`
Utility functions yang reusable
- Response helpers
- Error handling utilities
- Common functions

#### `/constants`
Aplikasi-wide constants
- HTTP status codes
- Error messages
- Configuration constants

### `/tests`
Unit tests menggunakan Vitest

## Design Patterns

### 1. Middleware Chain
```
Request
  ↓
Error Middleware (catch errors)
  ↓
Context Middleware (add request context)
  ↓
Logging Middleware (log request)
  ↓
Route Handler
  ↓
Response
```

### 2. Service Layer
Routes → Services → Business Logic
- Routes handle HTTP concerns
- Services contain domain logic
- Separation of concerns

### 3. Type Safety
- Zod untuk runtime validation
- TypeScript strict mode
- Type-safe API responses

### 4. Error Handling
```
Custom AppError
  ↓
Middleware catches & formats
  ↓
Standardized error response
```

## Best Practices Implemented

### Code Organization
✅ Modular structure dengan single responsibility
✅ Reusable middleware dan utilities
✅ Clean separation of concerns

### Type Safety
✅ Strict TypeScript configuration
✅ Path aliases untuk clean imports (@/)
✅ Type-safe validation dengan Zod

### Error Handling
✅ Centralized error middleware
✅ Consistent error response format
✅ Custom AppError class

### Logging & Monitoring
✅ Request/response logging
✅ Unique request ID tracking
✅ Performance metrics

### Testing
✅ Vitest configuration
✅ Test file structure
✅ Example tests

### Code Quality
✅ ESLint configuration
✅ Prettier formatting
✅ TypeScript strict mode

## Data Flow

### Request Flow
```
HTTP Request
    ↓
Middleware Pipeline
    ↓
Route Handler
    ↓
Service Layer
    ↓
Response Generation
    ↓
HTTP Response
```

### Type Flow
```
Request Body
    ↓
Zod Validation
    ↓
Typed Data
    ↓
Service Processing
    ↓
TypeScript Type
    ↓
JSON Response
```

## Configuration Management

Environment variables diload di `config/index.ts`:

```typescript
// Development
PORT=3000
NODE_ENV=development
LOG_LEVEL=info

// Production
PORT=8080
NODE_ENV=production
LOG_LEVEL=warn
```

## Scaling Considerations

### For Larger Projects
1. **Database Integration**
   - Add database layer
   - Create repository pattern
   - Use ORM (Prisma, TypeORM)

2. **Authentication**
   - JWT middleware
   - Role-based access control
   - Session management

3. **Validation**
   - Centralized validation rules
   - Custom validators
   - Request/response schemas

4. **Monitoring**
   - Structured logging
   - APM integration
   - Health checks

5. **Testing**
   - Unit tests for services
   - Integration tests for routes
   - E2E tests for workflows

## Related Files
- [API Documentation](./API.md)
- [Environment Variables](./ENV.md)
- [Main README](./README.md)
