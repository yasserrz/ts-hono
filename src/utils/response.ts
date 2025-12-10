import { Context } from 'hono';
import { HTTP_STATUS } from '@/constants';
import type { ApiResponse, ErrorResponse } from '@/types';

export class AppError extends Error {
  constructor(
    public message: string,
    public statusCode: number = HTTP_STATUS.INTERNAL_SERVER_ERROR
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export const sendSuccess = <T>(
  c: Context,
  data: T,
  statusCode: number = HTTP_STATUS.OK
): Response => {
  return c.json(
    {
      success: true,
      data,
      timestamp: Date.now(),
    } as ApiResponse<T>,
    statusCode as never
  );
};

export const sendError = (
  c: Context,
  error: AppError | Error,
  statusCode: number = HTTP_STATUS.INTERNAL_SERVER_ERROR
): Response => {
  const status = error instanceof AppError ? error.statusCode : statusCode;
  return c.json(
    {
      success: false,
      error: error.message,
      statusCode: status,
      timestamp: Date.now(),
    } as ErrorResponse,
    status as never
  );
};
