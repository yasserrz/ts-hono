import { createMiddleware } from 'hono/factory';
import type { AppContext } from '@/types';

export const contextMiddleware = createMiddleware<{
  Variables: AppContext;
}>(async (c, next) => {
  const requestId = crypto.randomUUID();
  c.set('requestId', requestId);
  c.set('timestamp', Date.now());

  await next();
});
