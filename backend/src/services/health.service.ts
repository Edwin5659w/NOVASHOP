import type { HealthStatus } from '@/types';
import { prisma } from '@/config/database';
import { getRedisClient } from '@/config/redis';
import { appConfig } from '@/config';
import { logger } from '@/utils/logger';

export class HealthService {
  public async getStatus(): Promise<HealthStatus> {
    const [database, redis] = await Promise.all([this.checkDatabase(), this.checkRedis()]);

    const isHealthy = database === 'up' && redis === 'up';
    const isDegraded = database === 'up' || redis === 'up';

    return {
      status: isHealthy ? 'ok' : isDegraded ? 'degraded' : 'down',
      service: appConfig.name,
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
      checks: {
        database,
        redis,
      },
    };
  }

  private async checkDatabase(): Promise<'up' | 'down' | 'unknown'> {
    try {
      await prisma.$queryRaw`SELECT 1`;
      return 'up';
    } catch (error) {
      logger.warn({ err: error }, 'Database health check failed');
      return 'down';
    }
  }

  private async checkRedis(): Promise<'up' | 'down' | 'unknown'> {
    try {
      const client = getRedisClient();
      const result = await client.ping();
      return result === 'PONG' ? 'up' : 'down';
    } catch (error) {
      logger.warn({ err: error }, 'Redis health check failed');
      return 'down';
    }
  }
}
