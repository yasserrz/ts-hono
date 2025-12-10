import { describe, it, expect, beforeEach, vi } from 'vitest';
import { healthService } from '@/services/health.service';

describe('Health Service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('getHealth', () => {
    it('should return health status with timestamp', () => {
      const health = healthService.getHealth();

      expect(health).toHaveProperty('status');
      expect(health).toHaveProperty('timestamp');
      expect(health).toHaveProperty('uptime');
      expect(health.status).toBe('healthy');
    });

    it('should return a valid ISO timestamp', () => {
      const health = healthService.getHealth();
      const timestamp = new Date(health.timestamp);

      expect(timestamp instanceof Date).toBe(true);
      expect(timestamp.getTime()).toBeGreaterThan(0);
    });

    it('should return positive uptime', () => {
      const health = healthService.getHealth();

      expect(health.uptime).toBeGreaterThan(0);
      expect(typeof health.uptime).toBe('number');
    });

    it('should return health data on multiple calls', () => {
      const health1 = healthService.getHealth();
      const health2 = healthService.getHealth();

      expect(health1.status).toBe(health2.status);
      expect(health2.uptime).toBeGreaterThanOrEqual(health1.uptime);
    });
  });
});
