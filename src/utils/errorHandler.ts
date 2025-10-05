import { AxiosError } from 'axios';

export interface ApiError {
  message: string;
  statusCode: number;
  details?: any;
}

export class AppError extends Error {
  constructor(
    public message: string,
    public statusCode: number,
    public details?: any
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export function handleApiError(error: unknown): AppError {
  if (error instanceof AxiosError) {
    const status = error.response?.status || 500;
    const data = error.response?.data;

    // Handle different error types
    switch (status) {
      case 400:
        return new AppError(
          data?.error || 'Invalid request. Please check your input.',
          400,
          data?.details
        );
      
      case 404:
        return new AppError(
          data?.error || 'Resource not found.',
          404
        );
      
      case 409:
        return new AppError(
          data?.error || 'Conflict with existing data.',
          409
        );
      
      case 500:
        return new AppError(
          'Server error. Please try again later.',
          500
        );
      
      default:
        return new AppError(
          data?.error || 'An unexpected error occurred.',
          status,
          data?.details
        );
    }
  }

  if (error instanceof Error) {
    return new AppError(error.message, 500);
  }

  return new AppError('An unexpected error occurred.', 500);
}

export function getErrorMessage(error: unknown): string {
  const appError = handleApiError(error);
  return appError.message;
}

export function isValidationError(error: unknown): boolean {
  return error instanceof AxiosError && error.response?.status === 400;
}

export function isConflictError(error: unknown): boolean {
  return error instanceof AxiosError && error.response?.status === 409;
}

export function isNotFoundError(error: unknown): boolean {
  return error instanceof AxiosError && error.response?.status === 404;
}