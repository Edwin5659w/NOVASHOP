import { API_ERROR_CODES, type ApiErrorCode } from '@novashop/shared';
import type { ApiErrorDetail } from '@novashop/shared';

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: ApiErrorCode;
  public readonly errors: ApiErrorDetail[] | null;
  public readonly isOperational: boolean;

  constructor(
    message: string,
    statusCode: number,
    code: ApiErrorCode = API_ERROR_CODES.INTERNAL_ERROR,
    errors: ApiErrorDetail[] | null = null,
    isOperational = true,
  ) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.code = code;
    this.errors = errors;
    this.isOperational = isOperational;
    Error.captureStackTrace(this, this.constructor);
  }
}

export class ValidationError extends AppError {
  constructor(message = 'Validation failed', errors: ApiErrorDetail[] | null = null) {
    super(message, 400, API_ERROR_CODES.VALIDATION_ERROR, errors);
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = 'Unauthorized') {
    super(message, 401, API_ERROR_CODES.UNAUTHORIZED);
  }
}

export class ForbiddenError extends AppError {
  constructor(message = 'Forbidden') {
    super(message, 403, API_ERROR_CODES.FORBIDDEN);
  }
}

export class NotFoundError extends AppError {
  constructor(message = 'Resource not found') {
    super(message, 404, API_ERROR_CODES.NOT_FOUND);
  }
}

export class ConflictError extends AppError {
  constructor(message = 'Resource conflict') {
    super(message, 409, API_ERROR_CODES.CONFLICT);
  }
}

export class RateLimitError extends AppError {
  constructor(message = 'Too many requests') {
    super(message, 429, API_ERROR_CODES.RATE_LIMITED);
  }
}
