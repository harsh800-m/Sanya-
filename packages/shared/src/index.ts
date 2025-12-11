/**
 * @monorepo/shared
 * Shared utilities and types for the monorepo
 */

export const APP_NAME = 'Monorepo';
export const APP_VERSION = '1.0.0';

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export const createResponse = <T>(data: T): ApiResponse<T> => ({
  success: true,
  data,
});

export const createErrorResponse = (error: string): ApiResponse<unknown> => ({
  success: false,
  error,
});
