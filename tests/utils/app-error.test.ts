import { describe, it, expect } from 'vitest';
import { AppError } from '@/utils/response';
import { HTTP_STATUS } from '@/constants';

describe('AppError', () => {
  describe('Constructor', () => {
    it('should create an error with message and default status code', () => {
      const error = new AppError('Test error');

      expect(error.message).toBe('Test error');
      expect(error.statusCode).toBe(HTTP_STATUS.INTERNAL_SERVER_ERROR);
      expect(error.name).toBe('AppError');
    });

    it('should create an error with custom status code', () => {
      const error = new AppError('Not found', HTTP_STATUS.NOT_FOUND);

      expect(error.message).toBe('Not found');
      expect(error.statusCode).toBe(HTTP_STATUS.NOT_FOUND);
    });

    it('should create an error with various status codes', () => {
      const testCases = [
        { message: 'Bad request', status: HTTP_STATUS.BAD_REQUEST },
        { message: 'Unauthorized', status: HTTP_STATUS.UNAUTHORIZED },
        { message: 'Forbidden', status: HTTP_STATUS.FORBIDDEN },
        { message: 'Server error', status: HTTP_STATUS.INTERNAL_SERVER_ERROR },
      ];

      testCases.forEach(({ message, status }) => {
        const error = new AppError(message, status);
        expect(error.message).toBe(message);
        expect(error.statusCode).toBe(status);
      });
    });
  });

  describe('Error Properties', () => {
    it('should extend Error class', () => {
      const error = new AppError('Test');
      expect(error instanceof Error).toBe(true);
    });

    it('should have proper error stack', () => {
      const error = new AppError('Test error');
      expect(error.stack).toBeDefined();
      expect(error.stack).toContain('AppError');
    });
  });

  describe('Serialization', () => {
    it('should be serializable to JSON', () => {
      const error = new AppError('Test error', HTTP_STATUS.NOT_FOUND);
      const json = JSON.stringify({
        message: error.message,
        statusCode: error.statusCode,
      });

      expect(json).toContain('Test error');
      expect(json).toContain(HTTP_STATUS.NOT_FOUND.toString());
    });
  });
});
