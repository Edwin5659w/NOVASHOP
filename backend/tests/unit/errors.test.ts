import { describe, it, expect } from 'vitest';
import { AppError, ValidationError, NotFoundError } from '@/errors';

describe('AppError hierarchy', () => {
  it('creates operational AppError with status and code', () => {
    const error = new AppError('Something failed', 500);

    expect(error.message).toBe('Something failed');
    expect(error.statusCode).toBe(500);
    expect(error.isOperational).toBe(true);
  });

  it('creates ValidationError with 400', () => {
    const error = new ValidationError('Invalid payload');

    expect(error.statusCode).toBe(400);
    expect(error.name).toBe('ValidationError');
  });

  it('creates NotFoundError with 404', () => {
    const error = new NotFoundError('User not found');

    expect(error.statusCode).toBe(404);
    expect(error.name).toBe('NotFoundError');
  });
});
