import type { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { API_ERROR_CODES } from '@novashop/shared';
import { AppError } from '@/errors';
import { sendError } from '@/utils/api-response';
import { logger } from '@/utils/logger';
import { appConfig } from '@/config';

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): Response {
  if (err instanceof ZodError) {
    const errors = err.errors.map((issue) => ({
      field: issue.path.join('.'),
      code: API_ERROR_CODES.VALIDATION_ERROR,
      message: issue.message,
    }));

    return sendError(res, 'Validation failed', 400, errors);
  }

  if (err instanceof AppError) {
    if (!err.isOperational) {
      logger.error({ err }, 'Non-operational application error');
    }

    return sendError(res, err.message, err.statusCode, err.errors);
  }

  logger.error({ err }, 'Unhandled error');

  const message = appConfig.isProduction ? 'Internal server error' : String(err);

  return sendError(res, message, 500, [
    {
      code: API_ERROR_CODES.INTERNAL_ERROR,
      message: 'An unexpected error occurred',
    },
  ]);
}
