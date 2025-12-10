import { Hono } from 'hono';
import { contextMiddleware } from '@/middleware/context';
import { errorMiddleware } from '@/middleware/error';
import { loggingMiddleware } from '@/middleware/logging';
import health from '@/routes/health';
import users from '@/routes/users';
import { config } from '@/config';
import type { AppContext } from '@/types';

const app = new Hono<{ Variables: AppContext }>();

// Middleware
app.use(errorMiddleware);
app.use(contextMiddleware);
app.use(loggingMiddleware);

// Routes
app.route('/health', health);
app.route('/users', users);

// 404 Handler
app.notFound((c) => {
  return c.json(
    {
      success: false,
      error: 'Not Found',
      statusCode: 404,
      timestamp: Date.now(),
    },
    404
  );
});

// Create and start server
import http from 'http';

const handler = app.fetch as (req: Request) => Promise<Response>;
const server = http.createServer(async (req: http.IncomingMessage, res: http.ServerResponse) => {
  const response = await handler(
    new Request(`http://${req.headers.host}${req.url}`, {
      method: req.method,
      headers: req.headers as Record<string, string>,
      body:
        req.method !== 'GET' && req.method !== 'HEAD'
          ? req
          : undefined,
    })
  );

  res.writeHead(response.status, Object.fromEntries(response.headers));
  res.end(await response.text());
});

server.listen(config.port, () => {
  console.log(`🚀 Server running on http://localhost:${config.port}`);
});
