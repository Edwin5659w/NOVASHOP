import type { Response } from 'express';
import type { ApiResponse, ApiErrorDetail } from '@novashop/shared';

export function sendSuccess<T>(
  res: Response,
  data: T,
  message = 'Success',
  statusCode = 200,
): Response {
  const body: ApiResponse<T> = {
    success: true,
    message,
    data,
    errors: null,
    timestamp: new Date().toISOString(),
  };

  return res.status(statusCode).json(body);
}

export function sendError(
  res: Response,
  message: string,
  statusCode = 500,
  errors: ApiErrorDetail[] | null = null,
): Response {
  const body: ApiResponse<null> = {
    success: false,
    message,
    data: null,
    errors,
    timestamp: new Date().toISOString(),
  };

  return res.status(statusCode).json(body);
}
