# Unit Tests

Comprehensive unit test suite for ts-hono project using Vitest.

## Test Coverage

### Services
- **health.service.test.ts** - Health check service tests
  - Service initialization
  - Health status validation
  - Timestamp and uptime verification

- **user.schema.test.ts** - User validation schema tests
  - Valid user data validation
  - Required field validation
  - Email format validation
  - Age validation
  - UUID validation
  - Safe parsing tests

### Utils
- **app-error.test.ts** - Custom AppError class tests
  - Error creation with custom status codes
  - Error inheritance
  - Error stack trace verification

- **send-response.test.ts** - Response utility functions tests
  - Success response handling
  - Error response handling
  - Status code management
  - Timestamp inclusion

### Constants
- **constants/index.test.ts** - Application constants tests
  - HTTP status codes validation
  - Constants immutability

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage

# Run specific test file
npm test -- tests/services/user.schema.test.ts
```

## Test Structure

Each test file follows this pattern:

```typescript
import { describe, it, expect } from 'vitest';

describe('Feature Name', () => {
  describe('Feature Aspect', () => {
    it('should do something specific', () => {
      // Arrange
      const input = setupTestData();

      // Act
      const result = functionToTest(input);

      // Assert
      expect(result).toBeDefined();
    });
  });
});
```

## Best Practices

1. **Descriptive Names** - Test names clearly describe what is being tested
2. **AAA Pattern** - Arrange, Act, Assert pattern for clear test flow
3. **Single Responsibility** - Each test validates one specific behavior
4. **Mocking** - Use vi.fn() for mocking dependencies
5. **Edge Cases** - Include tests for boundary conditions and error cases

## Coverage Goals

- **Services**: 100% coverage
- **Utils**: 100% coverage
- **Constants**: 100% coverage
- **Overall**: 80%+ coverage

## Adding New Tests

When adding new features:

1. Create test file in `tests/` with same structure as source
2. Follow existing naming conventions
3. Write tests before or alongside implementation (TDD)
4. Run `npm run test:coverage` to verify coverage
5. Ensure all tests pass before committing

## Debugging Tests

```bash
# Run tests with verbose output
npm test -- --reporter=verbose

# Debug a specific test
npm test -- tests/services/user.schema.test.ts --reporter=verbose
```

## Resources

- [Vitest Documentation](https://vitest.dev)
- [Testing Best Practices](https://vitest.dev/guide/)
- [Mocking Guide](https://vitest.dev/guide/mocking.html)
