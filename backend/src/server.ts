import { createApp } from './app';
import { appConfig } from '@/config';
import { connectDatabase, disconnectDatabase } from '@/config/database';
import { connectRedis, disconnectRedis } from '@/config/redis';
import { logger } from '@/utils/logger';

async function bootstrap(): Promise<void> {
  try {
    await connectDatabase();
    await connectRedis();

    const app = createApp();

    const server = app.listen(appConfig.port, () => {
      logger.info(
        {
          port: appConfig.port,
          env: appConfig.env,
          prefix: appConfig.apiPrefix,
        },
        `${appConfig.name} API listening`,
      );
    });

    const shutdown = async (signal: string): Promise<void> => {
      logger.info({ signal }, 'Graceful shutdown initiated');

      server.close(async () => {
        try {
          await disconnectRedis();
          await disconnectDatabase();
          logger.info('Graceful shutdown completed');
          process.exit(0);
        } catch (error) {
          logger.error({ err: error }, 'Error during shutdown');
          process.exit(1);
        }
      });
    };

    process.on('SIGINT', () => {
      void shutdown('SIGINT');
    });
    process.on('SIGTERM', () => {
      void shutdown('SIGTERM');
    });
  } catch (error) {
    logger.error({ err: error }, 'Failed to bootstrap application');
    process.exit(1);
  }
}

void bootstrap();
