import { Hono } from 'hono';
import { sendSuccess } from '@/utils/response';
import { healthService } from '@/services/health.service';
import type { AppContext } from '@/types';

const health = new Hono<{ Variables: AppContext }>();

health.get('/', (c) => {
  const data = healthService.getHealth();
  return sendSuccess(c, data);
});

export default health;
