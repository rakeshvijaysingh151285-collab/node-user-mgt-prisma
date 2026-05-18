import { ApiResponse } from '../types';

export const successResponse = <T>(
  data: T,
  message: string = 'Success',
  statusCode: number = 200
): ApiResponse<T> => ({
  success: true,
  statusCode,
  message,
  data,
});

export const errorResponse = <T = null>(
  message: string = 'Error',
  statusCode: number = 500,
  data: T | null = null
): ApiResponse<T> => ({
  success: false,
  statusCode,
  message,
  data,
});
