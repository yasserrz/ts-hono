import { describe, it, expect, beforeEach, vi } from 'vitest';
import { sendSuccess, sendError, AppError } from '@/utils/response';
import { HTTP_STATUS } from '@/constants';
import type { Context } from 'hono';

describe('Response Utilities', () => {
  let mockContext: any;
  let jsonMock: any;

  beforeEach(() => {
    jsonMock = vi.fn().mockReturnValue(new Response());
    mockContext = {
      json: jsonMock,
    };
  });

  describe('sendSuccess', () => {
    it('should send success response with data', () => {
      const data = { id: 1, name: 'Test' };
      sendSuccess(mockContext as Context, data);

      expect(mockContext.json).toHaveBeenCalledWith(
        expect.objectContaining({
          success: true,
          data,
        }),
        HTTP_STATUS.OK
      );
    });

    it('should use default status code 200 when not provided', () => {
      const data = { test: 'data' };
      sendSuccess(mockContext as Context, data);

      expect(jsonMock).toHaveBeenCalledWith(
        expect.any(Object),
        HTTP_STATUS.OK
      );
    });

    it('should use custom status code when provided', () => {
      const data = { id: 1 };
      sendSuccess(mockContext as Context, data, HTTP_STATUS.CREATED);

      expect(jsonMock).toHaveBeenCalledWith(
        expect.any(Object),
        HTTP_STATUS.CREATED
      );
    });

    it('should include timestamp in response', () => {
      const data = { message: 'success' };
      sendSuccess(mockContext as Context, data);

      const callArgs = jsonMock.mock.calls[0][0];
      expect(callArgs).toHaveProperty('timestamp');
      expect(typeof callArgs.timestamp).toBe('number');
    });

    it('should return Response object', () => {
      const data = { test: 'data' };
      const response = sendSuccess(mockContext as Context, data);

      expect(response).toBeInstanceOf(Response);
    });
  });

  describe('sendError', () => {
    it('should send error response with AppError', () => {
      const error = new AppError('Test error', HTTP_STATUS.BAD_REQUEST);
      sendError(mockContext as Context, error);

      expect(jsonMock).toHaveBeenCalledWith(
        expect.objectContaining({
          success: false,
          error: 'Test error',
          statusCode: HTTP_STATUS.BAD_REQUEST,
        }),
        HTTP_STATUS.BAD_REQUEST
      );
    });

    it('should use AppError status code', () => {
      const error = new AppError('Not found', HTTP_STATUS.NOT_FOUND);
      sendError(mockContext as Context, error);

      const callArgs = jsonMock.mock.calls[0];
      expect(callArgs[1]).toBe(HTTP_STATUS.NOT_FOUND);
    });

    it('should use custom status code for regular Error', () => {
      const error = new Error('Generic error');
      sendError(mockContext as Context, error, HTTP_STATUS.UNPROCESSABLE_ENTITY);

      expect(jsonMock).toHaveBeenCalledWith(
        expect.objectContaining({
          statusCode: HTTP_STATUS.UNPROCESSABLE_ENTITY,
        }),
        HTTP_STATUS.UNPROCESSABLE_ENTITY
      );
    });

    it('should use default status code 500 when not provided', () => {
      const error = new Error('Generic error');
      sendError(mockContext as Context, error);

      const callArgs = jsonMock.mock.calls[0];
      expect(callArgs[1]).toBe(HTTP_STATUS.INTERNAL_SERVER_ERROR);
    });

    it('should include error message in response', () => {
      const error = new AppError('Custom error message', HTTP_STATUS.FORBIDDEN);
      sendError(mockContext as Context, error);

      const callArgs = jsonMock.mock.calls[0][0];
      expect(callArgs.error).toBe('Custom error message');
    });

    it('should include timestamp in error response', () => {
      const error = new AppError('Test error');
      sendError(mockContext as Context, error);

      const callArgs = jsonMock.mock.calls[0][0];
      expect(callArgs).toHaveProperty('timestamp');
      expect(typeof callArgs.timestamp).toBe('number');
    });

    it('should return Response object', () => {
      const error = new AppError('Test error');
      const response = sendError(mockContext as Context, error);

      expect(response).toBeInstanceOf(Response);
    });
  });
});
