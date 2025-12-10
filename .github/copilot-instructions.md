# Hono TypeScript Project Setup Guidelines

## Project Overview
TypeScript Hono API dengan best practices, termasuk:
- Type-safe Hono framework
- Structured middleware pattern
- Centralized error handling
- Request validation dengan Zod
- Comprehensive logging
- Unit testing dengan Vitest

## Development Workflow

### Starting Development
```bash
npm run dev
```
Server akan berjalan di `http://localhost:3000`

### Code Quality
```bash
npm run lint          # Run ESLint
npm run format        # Format dengan Prettier
npm run type-check    # Check TypeScript types
```

### Testing
```bash
npm run test           # Run tests
npm run test:coverage  # Generate coverage report
```

### Building
```bash
npm run build  # Compile TypeScript ke JavaScript
npm run start  # Run production build
```

## Project Structure

```
src/
├── config/       # Environment & configuration
├── routes/       # HTTP route handlers
├── middleware/   # Request/response middleware
├── services/     # Business logic & validation
├── types/        # TypeScript type definitions
├── utils/        # Helper functions
├── constants/    # Application constants
└── index.ts      # Entry point

tests/           # Unit & integration tests
.vscode/         # VS Code configuration & tasks
```

## Key Technologies

- **Hono** v4.0.0 - Lightweight web framework
- **TypeScript** - Static type safety
- **Zod** - Runtime validation
- **Vitest** - Unit testing
- **ESLint** - Code linting
- **Prettier** - Code formatting

## Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Compile TypeScript to JavaScript |
| `npm run start` | Run production server |
| `npm run lint` | Run ESLint |
| `npm run format` | Format code with Prettier |
| `npm run type-check` | Check TypeScript types |
| `npm test` | Run unit tests |
| `npm run test:coverage` | Generate coverage report |

## Important Files

- **tsconfig.json** - TypeScript configuration with strict mode enabled
- **package.json** - Dependencies and scripts
- **.env.example** - Environment variable template
- **.env** - Local environment configuration
- **ARCHITECTURE.md** - Detailed architecture documentation
- **API.md** - API endpoint documentation
- **ENV.md** - Environment variable guide

## Best Practices Implemented

✅ **Type Safety**
- Strict TypeScript configuration
- Path aliases (@/) for clean imports
- Type-safe validation with Zod

✅ **Code Organization**
- Modular structure with single responsibility
- Clear separation of concerns
- Reusable middleware and utilities

✅ **Error Handling**
- Centralized error middleware
- Consistent error response format
- Custom AppError class

✅ **Logging & Monitoring**
- Request/response logging
- Unique request ID tracking
- Performance metrics

✅ **Testing**
- Vitest setup for unit tests
- Test file patterns (*.test.ts)
- Example test implementations

✅ **Code Quality**
- ESLint for linting
- Prettier for code formatting
- Type checking integration

## First Steps

1. Install dependencies: `npm install` (already done)
2. Review documentation:
   - README.md - Quick start
   - ARCHITECTURE.md - Design patterns
   - API.md - API endpoints
   - ENV.md - Environment setup

3. Start development:
   ```bash
   npm run dev
   ```

4. Test the API:
   - GET http://localhost:3000/health
   - GET http://localhost:3000/users
   - POST http://localhost:3000/users

## Configuration

### Environment Variables (.env)
```
PORT=3000
NODE_ENV=development
LOG_LEVEL=info
```

### TypeScript (tsconfig.json)
- Target: ES2020
- Strict mode enabled
- Path aliases configured
- Source maps enabled

### ESLint & Prettier
- Configured for TypeScript
- Code formatting rules
- Import organization

## Debugging

### VS Code Integration
- Tasks configured (.vscode/tasks.json)
- Extensions recommended (.vscode/extensions.json)
- TypeScript debugging support

### Common Issues

**Port Already in Use**
```bash
# Change PORT in .env
PORT=3001
```

**Module Not Found**
```bash
# Verify path alias in tsconfig.json
# Check src/ folder structure
```

**Type Errors**
```bash
npm run type-check  # Verify all types
```

## Extending the Project

### Adding New Routes
1. Create file in `src/routes/`
2. Implement route handler
3. Add validation with Zod (if needed)
4. Mount in `src/index.ts`

### Adding Services
1. Create file in `src/services/`
2. Implement business logic
3. Use in route handlers
4. Write tests in `tests/`

### Adding Middleware
1. Create file in `src/middleware/`
2. Use `createMiddleware` from Hono
3. Add to middleware chain in `src/index.ts`

### Adding Tests
1. Create `.test.ts` file in `tests/`
2. Use Vitest syntax (describe, it, expect)
3. Run with `npm test`

## Resources

- [Hono Documentation](https://hono.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Zod Documentation](https://zod.dev)
- [Vitest Guide](https://vitest.dev)
- [ESLint Configuration](https://eslint.org/docs/rules/)

## Notes for Copilot

When working on this project:
- Maintain type safety - use strict TypeScript
- Follow the existing project structure
- Use Zod for validation
- Implement middleware for cross-cutting concerns
- Write tests for new features
- Keep error handling consistent
- Update API.md when adding endpoints
- Reference ARCHITECTURE.md for design patterns
