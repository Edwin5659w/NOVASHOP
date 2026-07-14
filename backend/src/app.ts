import express, { type Application } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import morgan from 'morgan';
import { appConfig, corsConfig } from '@/config';
import { apiRouter } from '@/routes';
import { errorHandler, notFoundHandler, rateLimiter, sanitizeInput } from '@/middlewares';
import { setupSwagger } from '@/docs/swagger';
import { logger } from '@/utils/logger';

export function createApp(): Application {
  const app = express();

  app.set('trust proxy', 1);

  app.use(helmet());
  app.use(
    cors({
      origin: corsConfig.origin,
      credentials: corsConfig.credentials,
    }),
  );
  app.use(compression());
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));
  app.use(sanitizeInput);
  app.use(rateLimiter);

  if (!appConfig.isTest) {
    app.use(
      morgan(appConfig.isProduction ? 'combined' : 'dev', {
        stream: {
          write: (message: string) => {
            logger.info(message.trim());
          },
        },
      }),
    );
  }

  setupSwagger(app);

  app.use(appConfig.apiPrefix, apiRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
