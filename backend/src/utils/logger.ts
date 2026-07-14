import path from 'node:path';
import pino, { type Logger, type LoggerOptions } from 'pino';
import { loggerConfig, appConfig } from '@/config';

const logDir = path.resolve(process.cwd(), loggerConfig.dir);

const baseOptions: LoggerOptions = {
  level: loggerConfig.level,
  base: {
    service: 'novashop-api',
    env: appConfig.env,
  },
  timestamp: pino.stdTimeFunctions.isoTime,
  redact: {
    paths: [
      'req.headers.authorization',
      'req.headers.cookie',
      'password',
      'refreshToken',
      'accessToken',
      'smtp.auth.pass',
    ],
    censor: '[REDACTED]',
  },
};

function createLogger(): Logger {
  if (appConfig.isDevelopment) {
    return pino({
      ...baseOptions,
      transport: {
        targets: [
          {
            target: 'pino-pretty',
            level: loggerConfig.level,
            options: {
              colorize: true,
              translateTime: 'SYS:standard',
              ignore: 'pid,hostname',
            },
          },
          {
            target: 'pino/file',
            level: 'error',
            options: { destination: path.join(logDir, 'error.log'), mkdir: true },
          },
          {
            target: 'pino/file',
            level: 'info',
            options: { destination: path.join(logDir, 'info.log'), mkdir: true },
          },
          {
            target: 'pino/file',
            level: 'warn',
            options: { destination: path.join(logDir, 'warn.log'), mkdir: true },
          },
          {
            target: 'pino/file',
            level: 'debug',
            options: { destination: path.join(logDir, 'debug.log'), mkdir: true },
          },
        ],
      },
    });
  }

  return pino({
    ...baseOptions,
    transport: {
      targets: [
        {
          target: 'pino/file',
          level: 'error',
          options: { destination: path.join(logDir, 'error.log'), mkdir: true },
        },
        {
          target: 'pino/file',
          level: 'info',
          options: { destination: path.join(logDir, 'info.log'), mkdir: true },
        },
        {
          target: 'pino/file',
          level: 'warn',
          options: { destination: path.join(logDir, 'warn.log'), mkdir: true },
        },
        {
          target: 'pino/file',
          level: 'debug',
          options: { destination: path.join(logDir, 'debug.log'), mkdir: true },
        },
      ],
    },
  });
}

export const logger: Logger = createLogger();

export const logError = (message: string, error?: unknown): void => {
  logger.error({ err: error }, message);
};

export const logInfo = (message: string, meta?: Record<string, unknown>): void => {
  logger.info(meta ?? {}, message);
};

export const logWarn = (message: string, meta?: Record<string, unknown>): void => {
  logger.warn(meta ?? {}, message);
};

export const logDebug = (message: string, meta?: Record<string, unknown>): void => {
  logger.debug(meta ?? {}, message);
};
