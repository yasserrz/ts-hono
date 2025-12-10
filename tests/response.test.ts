import { describe, it, expect } from 'vitest';
import { AppError, } from '@/utils/response';
import { HTTP_STATUS } from '@/constants';

describe('Response Utilities', () => {
  describe('AppError', () => {
    it('should create an error with default status code', () => {
      const error = new AppError('Test error');
      expect(error.message).toBe('Test error');
      expect(error.statusCode).toBe(HTTP_STATUS.INTERNAL_SERVER_ERROR);
    });

    it('should create an error with custom status code', () => {
      const error = new AppError('Not found', HTTP_STATUS.NOT_FOUND);
      expect(error.message).toBe('Not found');
      expect(error.statusCode).toBe(HTTP_STATUS.NOT_FOUND);
    });
  });
});
