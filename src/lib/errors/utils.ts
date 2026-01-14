import type { AxiosError } from 'axios';

import { ApiError } from './api-error';

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

export function extractApiError(error: unknown): ApiError | null {
  if (isApiError(error)) {
    return error;
  }

  if (isAxiosError(error)) {
    return ApiError.fromAxiosError(error);
  }

  return null;
}

export function isAxiosError(error: unknown): error is AxiosError {
  return (
    typeof error === 'object' &&
    error !== null &&
    'config' in error &&
    'response' in error
  );
}

export function getErrorMessage(
  error: unknown,
  fallback: string = 'An unknown error occurred',
): string {
  const apiError = extractApiError(error);

  if (apiError) {
    return apiError.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === 'string') {
    return error;
  }

  return fallback;
}
