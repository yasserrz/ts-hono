import { createMiddleware } from 'hono/factory';
import type { AppContext } from '@/types';

export const loggingMiddleware = createMiddleware<{
  Variables: AppContext;
}>(async (c, next) => {
  const start = Date.now();
  const requestId = c.get('requestId');

  console.log(`[${requestId}] ${c.req.method} ${c.req.path}`);

  await next();

  const duration = Date.now() - start;
  console.log(`[${requestId}] ${c.req.method} ${c.req.path} - ${c.res.status} (${duration}ms)`);
});
