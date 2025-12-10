import { createMiddleware } from 'hono/factory';
import type { AppContext } from '@/types';

export const errorMiddleware = createMiddleware<{
  Variables: AppContext;
}>(async (c, next) => {
  try {
    await next();
  } catch (error) {
    const statusCode =
      error instanceof Error && 'statusCode' in error ? (error.statusCode as number) : 500;
    const message = error instanceof Error ? error.message : 'Internal server error';

    c.status(statusCode as never);
    return c.json({
      success: false,
      error: message,
      statusCode,
      timestamp: Date.now(),
    });
  }
}) as never;
