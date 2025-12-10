import { describe, it, expect } from 'vitest';
import { userSchema, type User } from '@/services/user.schema';
import { ZodError } from 'zod';

describe('User Schema', () => {
  describe('Valid User Data', () => {
    it('should validate a complete user object', () => {
      const userData = {
        id: '123e4567-e89b-12d3-a456-426614174000',
        name: 'John Doe',
        email: 'john@example.com',
        age: 30,
        createdAt: new Date(),
      };

      const result = userSchema.parse(userData);
      expect(result.name).toBe('John Doe');
      expect(result.email).toBe('john@example.com');
    });

    it('should validate user with required fields only', () => {
      const userData = {
        name: 'Jane Doe',
        email: 'jane@example.com',
      };

      const result = userSchema.parse(userData);
      expect(result.name).toBe('Jane Doe');
      expect(result.email).toBe('jane@example.com');
      expect(result.id).toBeUndefined();
      expect(result.age).toBeUndefined();
    });

    it('should accept optional fields when provided', () => {
      const userData = {
        name: 'Bob Smith',
        email: 'bob@example.com',
        age: 25,
      };

      const result = userSchema.parse(userData);
      expect(result.age).toBe(25);
    });
  });

  describe('Invalid User Data', () => {
    it('should reject missing name', () => {
      const userData = {
        email: 'test@example.com',
      };

      expect(() => userSchema.parse(userData)).toThrow(ZodError);
    });

    it('should reject empty name', () => {
      const userData = {
        name: '',
        email: 'test@example.com',
      };

      expect(() => userSchema.parse(userData)).toThrow(ZodError);
    });

    it('should reject missing email', () => {
      const userData = {
        name: 'Test User',
      };

      expect(() => userSchema.parse(userData)).toThrow(ZodError);
    });

    it('should reject invalid email format', () => {
      const userData = {
        name: 'Test User',
        email: 'invalid-email',
      };

      expect(() => userSchema.parse(userData)).toThrow(ZodError);
    });

    it('should reject negative age', () => {
      const userData = {
        name: 'Test User',
        email: 'test@example.com',
        age: -5,
      };

      expect(() => userSchema.parse(userData)).toThrow(ZodError);
    });

    it('should reject non-integer age', () => {
      const userData = {
        name: 'Test User',
        email: 'test@example.com',
        age: 25.5,
      };

      expect(() => userSchema.parse(userData)).toThrow(ZodError);
    });

    it('should reject invalid UUID', () => {
      const userData = {
        id: 'not-a-uuid',
        name: 'Test User',
        email: 'test@example.com',
      };

      expect(() => userSchema.parse(userData)).toThrow(ZodError);
    });
  });

  describe('Type Inference', () => {
    it('should infer correct User type', () => {
      const userData = {
        name: 'Test User',
        email: 'test@example.com',
      };

      const user: User = userSchema.parse(userData);
      expect(user).toBeDefined();
      expect(typeof user.name).toBe('string');
      expect(typeof user.email).toBe('string');
    });
  });

  describe('Safe Parsing', () => {
    it('should use safeParse for error handling', () => {
      const userData = {
        name: 'Test User',
        email: 'invalid-email',
      };

      const result = userSchema.safeParse(userData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error).toBeDefined();
      }
    });

    it('should return success for valid data with safeParse', () => {
      const userData = {
        name: 'Test User',
        email: 'test@example.com',
      };

      const result = userSchema.safeParse(userData);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.name).toBe('Test User');
      }
    });
  });
});
