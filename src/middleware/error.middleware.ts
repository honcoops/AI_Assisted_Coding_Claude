import { Request, Response, NextFunction } from 'express';
import logger from '../config/logger';
import { ApiError } from '../types/user.types';

/**
 * Custom error class for API errors
 */
export class AppError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public isOperational = true
  ) {
    super(message);
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

/**
 * Global error handling middleware
 */
export const errorHandler = (
  err: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  if (err instanceof AppError) {
    logger.error('Application error', {
      statusCode: err.statusCode,
      message: err.message,
      path: req.path,
      method: req.method,
      stack: err.stack,
    });

    const errorResponse: ApiError = {
      status: err.statusCode,
      message: err.message,
    };

    res.status(err.statusCode).json(errorResponse);
    return;
  }

  // Handle unexpected errors
  logger.error('Unexpected error', {
    message: err.message,
    path: req.path,
    method: req.method,
    stack: err.stack,
  });

  const errorResponse: ApiError = {
    status: 500,
    message: 'Internal server error',
  };

  res.status(500).json(errorResponse);
};
