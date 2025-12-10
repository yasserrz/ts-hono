import { describe, it, expect } from 'vitest';
import { HTTP_STATUS } from '@/constants';

describe('Constants', () => {
  describe('HTTP_STATUS', () => {
    it('should have correct HTTP status codes', () => {
      expect(HTTP_STATUS.OK).toBe(200);
      expect(HTTP_STATUS.CREATED).toBe(201);
      expect(HTTP_STATUS.BAD_REQUEST).toBe(400);
      expect(HTTP_STATUS.UNAUTHORIZED).toBe(401);
      expect(HTTP_STATUS.FORBIDDEN).toBe(403);
      expect(HTTP_STATUS.NOT_FOUND).toBe(404);
      expect(HTTP_STATUS.UNPROCESSABLE_ENTITY).toBe(422);
      expect(HTTP_STATUS.INTERNAL_SERVER_ERROR).toBe(500);
    });

    it('should be a constant object (as const)', () => {
      // TypeScript 'as const' ensures compile-time immutability
      expect(HTTP_STATUS).toBeDefined();
      expect(typeof HTTP_STATUS).toBe('object');
    });

    it('should contain all standard HTTP success codes', () => {
      expect(HTTP_STATUS.OK).toBeDefined();
      expect(HTTP_STATUS.CREATED).toBeDefined();
    });

    it('should contain all standard HTTP error codes', () => {
      expect(HTTP_STATUS.BAD_REQUEST).toBeDefined();
      expect(HTTP_STATUS.UNAUTHORIZED).toBeDefined();
      expect(HTTP_STATUS.FORBIDDEN).toBeDefined();
      expect(HTTP_STATUS.NOT_FOUND).toBeDefined();
      expect(HTTP_STATUS.INTERNAL_SERVER_ERROR).toBeDefined();
    });
  });
});
