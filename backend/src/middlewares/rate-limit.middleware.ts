import type { RequestHandler } from 'express';
import rateLimit from 'express-rate-limit';
import { rateLimitConfig } from '@/config';
import { API_ERROR_CODES } from '@novashop/shared';

export const rateLimiter: RequestHandler = rateLimit({
  windowMs: rateLimitConfig.windowMs,
  max: rateLimitConfig.max,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests, please try again later',
    data: null,
    errors: [
      {
        code: API_ERROR_CODES.RATE_LIMITED,
        message: 'Rate limit exceeded',
      },
    ],
    timestamp: new Date().toISOString(),
  },
});
